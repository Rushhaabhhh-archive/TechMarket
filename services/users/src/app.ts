import express from "express";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { validateRequestBody } from "zod-express-middleware";
import { KafkaEventBus } from "../../../libs/kafka/eventbus";
import { User } from "./models";
import { signToken } from "./middleware";

const app = express();
app.use(express.json());

const eventBus = new KafkaEventBus({
  clientId: "user-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
  groupId: "user-service-group",
});

// Register a new user
app.post(
  "/auth/register",
  validateRequestBody(
    z.object({
      username: z.string(),
      password: z.string(),
    })
  ),
  async (req, res) => {
    try {
      const { username, password } = req.body;

      // Check if the username already exists
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        res.status(400).json({ error: "username already exists" });
        return;
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create the new user
      const newUser = await User.create({ username, password: hashedPassword });

      // Generate JWT token
      const token = signToken(newUser.id);

      // Publish a Kafka event
      await eventBus.publish("user.registered", {
        userId: newUser.id,
        username: newUser.username,
        timestamp: new Date().toISOString(),
      });

      res.status(201).json({ result: { user: newUser, access_token: token } });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
);

// Get all users
app.get("/users", async (req, res) => {
  try {
    const users = await User.find({});
    res.json({ result: users });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get a user by ID
app.get("/users/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }
    res.json({ result: user });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Update a user
app.put(
  "/users/:id",
  validateRequestBody(
    z.object({
      username: z.string().optional(),
      password: z.string().optional(),
    })
  ),
  async (req, res) => {
    try {
      const { username, password } = req.body;
      const user = await User.findByIdAndUpdate(
        req.params.id,
        { username, password },
        { new: true }
      );

      if (!user) {
        res.status(404).json({ error: "User not found" });
        return;
      }

      // Publish a Kafka event
      await eventBus.publish("user.updated", {
        userId: user.id,
        username: user.username,
        password: user.password,
        timestamp: new Date().toISOString(),
      });

      res.json({ result: user });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
);

// Delete a user
app.delete("/users/:id", async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    // Publish a Kafka event
    await eventBus.publish("user.deleted", {
      userId: user.id,
      timestamp: new Date().toISOString(),
    });

    res.json({ result: user });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default app;
