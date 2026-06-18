// src/app/api/auth/signup/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken, setSessionCookie, isAdminCredentials } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, password, fullName, description, experience, age } = body;

    // Validation
    if (!name || !email || !password || !fullName || age === undefined) {
      return NextResponse.json(
        { error: "Required fields: name, email, password, fullName, age" },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "Email is already registered" },
        { status: 400 }
      );
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Determine role (dynamically verify if matches admin email in env)
    const isMainAdmin = isAdminCredentials(email);
    const role = isMainAdmin ? "admin" : "user";

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      fullName,
      description: description || "",
      experience: experience || "",
      age: Number(age),
      role,
      package: "none",
      packageStatus: "active",
    });

    // Sign JWT and set cookie
    const token = signToken({
      id: newUser._id.toString(),
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
    });

    await setSessionCookie(token);

    return NextResponse.json(
      {
        message: "User registered successfully",
        user: {
          id: newUser._id,
          name: newUser.name,
          email: newUser.email,
          fullName: newUser.fullName,
          role: newUser.role,
          package: newUser.package,
          packageStatus: newUser.packageStatus,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}
