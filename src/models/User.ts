// src/models/User.ts
import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Username is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
    },
    fullName: {
      type: String,
      required: [true, "Full name is required"],
      trim: true,
    },
    description: {
      type: String,
      default: "",
    },
    experience: {
      type: String,
      default: "",
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    package: {
      type: String,
      enum: ["none", "basic", "standard", "premium"],
      default: "none",
    },
    packageStatus: {
      type: String,
      enum: ["active", "seized"],
      default: "active",
    },
  },
  { timestamps: true }
);

// Prevent compiling model query multiple times
export default mongoose.models.User || mongoose.model("User", UserSchema);
