import express from "express";
import morgan from "morgan";
import { z } from "zod";
import { validateRequestBody } from "zod-express-middleware";
import { KafkaEventBus } from "../../../libs/kafka/eventbus";
import { Product } from "./models";

const app = express();
app.use(express.json());
app.use(morgan("common"));

const eventBus = new KafkaEventBus({
  clientId: "product-service",
  brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
  groupId: "product-service-group",
});

// Create a new produc
app.post(
  "/products",
  validateRequestBody(
    z.object({
      name: z.string(),
      price: z.number(),
      quantity: z.number(),
    })
  ),
  async (req, res) => {
    try {
      const { name, price, quantity } = req.body;

      // Create the new product
      const product = await Product.create({ name, price, quantity });

      // Publish a Kafka event
      await eventBus.publish("product.created", {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
        timestamp: new Date().toISOString(),
      });

      res.status(201).json({ result: product });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
);

// Get all products
app.get("/products", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json({ result: products });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Get a product by ID
app.get("/products/:id", async (req: { params: { id: any; }; }, res: { status: (arg0: number) => { (): any; new(): any; json: { (arg0: { error: string; }): void; new(): any; }; }; json: (arg0: { result: Document<unknown, {}, { name: string; price: number; quantity: number; }> & { name: string; price: number; quantity: number; } & { _id: Types.ObjectId; } & { __v: number; }; }) => void; }) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json({ result: product });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

// Update a product
app.put(
  "/products/:id",
  validateRequestBody(
    z.object({
      name: z.string().optional(),
      price: z.number().optional(),
      quantity: z.number().optional(),
    })
  ),
  async (req, res) => {
    try {
      const { name, price, quantity } = req.body;
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        { name, price, quantity },
        { new: true }
      );

      if (!product) {
        res.status(404).json({ error: "Product not found" });
        return;
      }

      // Publish a Kafka event
      await eventBus.publish("product.updated", {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: product.quantity,
        timestamp: new Date().toISOString(),
      });

      res.json({ result: product });
    } catch (error) {
      res.status(500).json({ error: (error as Error).message });
    }
  }
);

// Delete a product
app.delete("/products/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    // Publish a Kafka event
    await eventBus.publish("product.deleted", {
      productId: product.id,
      timestamp: new Date().toISOString(),
    });

    res.json({ result: product });
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

export default app;
