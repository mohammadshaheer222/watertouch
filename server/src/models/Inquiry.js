import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema(
  {
    customerName: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    productSlugs: [{ type: String }],
    message: { type: String, default: "" },
    status: {
      type: String,
      enum: ["new", "contacted", "quoted"],
      default: "new",
    },
  },
  { timestamps: true },
);

export const Inquiry = mongoose.models.Inquiry || mongoose.model("Inquiry", inquirySchema);
