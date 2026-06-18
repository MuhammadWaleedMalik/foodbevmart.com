// src/app/api/auth/logout/route.ts
import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";

export async function POST() {
  try {
    await clearSessionCookie();
    return NextResponse.json({ message: "Logged out successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to log out" }, { status: 500 });
  }
}

// Support GET requests for easy sign out if needed
export async function GET() {
  try {
    await clearSessionCookie();
    return NextResponse.json({ message: "Logged out successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: "Failed to log out" }, { status: 500 });
  }
}
