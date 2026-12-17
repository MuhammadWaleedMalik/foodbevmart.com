// src/app/api/admin/config/route.ts
import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import SiteConfig from "@/models/SiteConfig";

// GET: Retrieve public site configuration
export async function GET() {
  try {
    await connectDB();
    let config = await SiteConfig.findOne({ key: "global" });
    if (!config) {
      // Create default config
      config = await SiteConfig.create({
        key: "global",
        contactEmail: "contact@foodbevmart.invalid",
        contactPhone: "+1 (555) 019-2834",
        contactAddress: "100 Sourcing Way, Suite 400, New York, NY 10001",
        companyName: "Foodbevmart Inc.",
      });
    }
    return NextResponse.json({ config });
  } catch (error: any) {
    console.error("Fetch site config error:", error);
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}

// POST/PUT: Update site configuration (Admin only)
export async function POST(req: Request) {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") {
      return NextResponse.json({ error: "Admin authorization required" }, { status: 403 });
    }

    const body = await req.json();
    const { contactEmail, contactPhone, contactAddress, companyName } = body;

    await connectDB();

    const config = await SiteConfig.findOneAndUpdate(
      { key: "global" },
      {
        contactEmail,
        contactPhone,
        contactAddress,
        companyName,
      },
      { new: true, upsert: true }
    );

    return NextResponse.json({
      message: "Site configuration updated successfully",
      config,
    });
  } catch (error: any) {
    console.error("Update site config error:", error);
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}
