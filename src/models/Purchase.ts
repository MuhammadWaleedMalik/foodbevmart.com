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
    cardName: {
      type: String,
      required: true,
    },
    cardNumber: {
      type: String,
      required: true,
    },
    cardExpiry: {
      type: String,
      required: true,
    },
    cardCvc: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Purchase || mongoose.model("Purchase", PurchaseSchema);
