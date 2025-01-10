import { config } from "dotenv";
import mongoose from "mongoose";

import app from "./app";

config();


const main = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) throw new Error("MONGO_URI is not defined");
  
  await mongoose.connect(mongoUri);
};

main()
  .then(() => {
    app.listen(process.env["USERS_SERVICE_PORT"], () => {
      console.log(
        `Users service is running on port ${process.env.USERS_SERVICE_PORT}`
      );
    });
  })
  .catch(async (e) => {
    console.error(e);
    process.exit(1);
  });