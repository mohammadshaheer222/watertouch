import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import apiRouter from "./routes/api.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/watertouch";

app.use(cors());
app.use(express.json());
app.use("/api", apiRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

async function start() {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => {
    console.log(`WaterTouch Express API listening on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error("Failed to start WaterTouch API:", error);
  process.exit(1);
});
