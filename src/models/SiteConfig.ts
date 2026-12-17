// src/models/SiteConfig.ts
import mongoose, { Schema } from "mongoose";

const SiteConfigSchema = new Schema(
  {
    key: {
      type: String,
      default: "global",
      unique: true,
    },
    contactEmail: {
      type: String,
      default: "contact@foodbevmart.invalid",
    },
    contactPhone: {
      type: String,
      default: "+1 (555) 019-2834",
    },
    contactAddress: {
      type: String,
      default: "100 Sourcing Way, Suite 400, New York, NY 10001",
    },
    companyName: {
      type: String,
      default: "Foodbevmart Inc.",
    },
  },
  { timestamps: true }
);

export default mongoose.models.SiteConfig || mongoose.model("SiteConfig", SiteConfigSchema);
