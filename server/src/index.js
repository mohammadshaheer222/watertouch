import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import apiRouter from "./routes/api.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || "mongodb://127.0.0.1:27017/watertouch";

let connectionPromise = null;

/**
 * Reuses an active Mongoose connection across serverless invocations
 * while avoiding startup crashes when /api/health is queried without DB.
 */
async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) return;
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(MONGO_URI).catch((error) => {
      connectionPromise = null;
      throw error;
    });
  }
  await connectionPromise;
}

async function ensureDatabase(_req, res, next) {
  try {
    await connectToDatabase();
    return next();
  } catch (error) {
    return next(error);
  }
}

app.use(cors());
app.use(express.json());
app.use(["/api/products", "/api/inquiries"], ensureDatabase);
app.use("/api", apiRouter);

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});

if (!process.env.VERCEL) {
  connectToDatabase()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`WaterTouch Express API listening on http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Failed to start WaterTouch API:", error);
      process.exit(1);
    });
}

export default app;
