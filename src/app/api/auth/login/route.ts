// src/app/api/auth/login/route.ts
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { signToken, setSessionCookie, isAdminCredentials } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    await connectDB();

    let userObj = null;

    // Check if matching Admin credentials in Env file
    if (isAdminCredentials(email, password)) {
      // Find or create admin user in DB
      let adminUser = await User.findOne({ email });
      if (!adminUser) {
        // Create admin user dynamically in DB
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        adminUser = await User.create({
          name: "admin",
          email: email,
          password: hashedPassword,
          fullName: "System Admin",
          description: "Primary Administrator Account",
          experience: "Unlimited",
          age: 30,
          role: "admin",
          package: "none",
          packageStatus: "active",
        });
      } else if (adminUser.role !== "admin") {
        // Ensure role is admin if env credentials are correct
        adminUser.role = "admin";
        await adminUser.save();
      }
      userObj = adminUser;
    } else {
      // Normal database user check
      const user = await User.findOne({ email });
      if (!user) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }

      // Compare password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
      }

      // Check if user is admin via database role (even if not using the exact env credentials)
      userObj = user;
    }

    // Sign JWT and set cookie
    const token = signToken({
      id: userObj._id.toString(),
      email: userObj.email,
      name: userObj.name,
      role: userObj.role,
    });

    await setSessionCookie(token);

    return NextResponse.json({
      message: "Logged in successfully",
      user: {
        id: userObj._id,
        name: userObj.name,
        email: userObj.email,
        fullName: userObj.fullName,
        role: userObj.role,
        package: userObj.package,
        packageStatus: userObj.packageStatus,
      },
    });
  } catch (error: any) {
    console.error("Login error:", error);
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}
