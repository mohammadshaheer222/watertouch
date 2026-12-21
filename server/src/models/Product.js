import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    categoryTag: { type: String, required: true },
    specLabel: { type: String, required: true },
    usageBadge: { type: String, required: true },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, required: true },
    highlights: [{ type: String }],
    visualVariant: { type: String, required: true },
  },
  { timestamps: true },
);

export const Product = mongoose.models.Product || mongoose.model("Product", productSchema);
