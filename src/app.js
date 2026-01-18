import express from "express";
import v1Routes from "./v1/routes/index.js";

const app = express();

app.use(express.json());

// API versions
app.use("/v1", v1Routes);

export default app;
