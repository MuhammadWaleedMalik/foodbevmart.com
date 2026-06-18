// src/app/api/admin/users/seize/route.ts
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Admin authorization required" }, { status: 403 });
    }

    const body = await req.json();
    const { userId, status } = body; // status can be "seized" or "active"

    if (!userId || !status) {
      return NextResponse.json({ error: "userId and status are required" }, { status: 400 });
    }

    if (!["active", "seized"].includes(status)) {
      return NextResponse.json({ error: "Invalid status. Must be 'active' or 'seized'" }, { status: 400 });
    }

    await connectDB();

    const user = await User.findById(userId);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    user.packageStatus = status;
    await user.save();

    return NextResponse.json({
      message: `User package status updated to ${status}`,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        package: user.package,
        packageStatus: user.packageStatus,
      },
    });
  } catch (error: any) {
    console.error("Admin seize package error:", error);
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}
