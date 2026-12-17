// src/models/Purchase.ts
import mongoose, { Schema } from "mongoose";

const PurchaseSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    packageName: {
      type: String,
      enum: ["basic", "standard", "premium"],
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    cardName: { type: String, select: false },
    cardNumber: { type: String, select: false },
    cardExpiry: { type: String, select: false },
    cardCvc: { type: String, select: false },
  },
  { timestamps: true }
);

export default mongoose.models.Purchase || mongoose.model("Purchase", PurchaseSchema);
