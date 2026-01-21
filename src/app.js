import "dotenv/config";
import express from "express";
import v1Routes from "./v1/routes/index.js";

const app = express();
// server.js (or index.js)

import { connectMongo } from "./db/db.js";
console.log("MONGO_URI:", process.env.MONGO_URI);

app.use(express.json());
connectMongo().catch((err) => {
  console.error("Failed to connect to MongoDB", err);
  process.exit(1);
});
// API versions
app.use("/v1", v1Routes);

export default app;
