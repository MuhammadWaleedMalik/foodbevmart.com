// src/app/api/purchase/route.ts
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import Purchase from "@/models/Purchase";

// POST: Select and buy a package (checkout)
export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Authentication required" }, { status: 401 });
    }

    const body = await req.json();
    const { packageName, cardName, cardNumber, cardExpiry, cardCvc } = body;

    if (!packageName || !cardName || !cardNumber || !cardExpiry || !cardCvc) {
      return NextResponse.json(
        { error: "Required fields: packageName, cardName, cardNumber, cardExpiry, cardCvc" },
        { status: 400 }
      );
    }

    if (!["basic", "standard", "premium"].includes(packageName.toLowerCase())) {
      return NextResponse.json({ error: "Invalid package selected" }, { status: 400 });
    }

    // Determine prices
    const packagePrices: Record<string, number> = {
      basic: 29,
      standard: 99,
      premium: 299,
    };
    const amount = packagePrices[packageName.toLowerCase()];

    await connectDB();

    // Verify user is not admin
    const user = await User.findById(session.id);
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.role === "admin") {
      return NextResponse.json({ error: "Admins cannot purchase packages" }, { status: 403 });
    }

    // Create purchase record (store raw mock data for testing)
    const newPurchase = await Purchase.create({
      userId: user._id,
      packageName: packageName.toLowerCase(),
      amount,
      cardName,
      cardNumber, // stored directly for testing crud
      cardExpiry,
      cardCvc,
    });

    // Update user's package and status
    user.package = packageName.toLowerCase();
    user.packageStatus = "active";
    await user.save();

    return NextResponse.json(
      {
        message: `Successfully subscribed to the ${packageName} plan!`,
        purchase: newPurchase,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          package: user.package,
          packageStatus: user.packageStatus,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Purchase error:", error);
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}

// GET: List all purchases (Admin only)
export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    await connectDB();
    const purchases = await Purchase.find()
      .populate("userId", "name email fullName")
      .sort({ createdAt: -1 });

    return NextResponse.json({ purchases });
  } catch (error: any) {
    console.error("Fetch purchases error:", error);
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}
