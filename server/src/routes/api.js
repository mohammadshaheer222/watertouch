import express from "express";
import { Inquiry } from "../models/Inquiry.js";
import { Product } from "../models/Product.js";

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({ status: "ok", service: "watertouch-api" });
});

router.get("/products", async (_req, res, next) => {
  try {
    const products = await Product.find().sort({ createdAt: 1 }).lean();
    res.json({ data: products });
  } catch (err) {
    next(err);
  }
});

router.post("/inquiries", async (req, res, next) => {
  try {
    const { customerName, email, phone, productSlugs, message } = req.body;
    if (!customerName || !email || !phone) {
      return res.status(400).json({ error: "customerName, email, and phone are required." });
    }
    const created = await Inquiry.create({
      customerName,
      email,
      phone,
      productSlugs: Array.isArray(productSlugs) ? productSlugs : [],
      message: message || "",
    });
    return res.status(201).json({ data: created });
  } catch (err) {
    return next(err);
  }
});

export default router;
