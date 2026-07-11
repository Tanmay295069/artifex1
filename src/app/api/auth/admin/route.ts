import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import { createSessionToken, SESSION_COOKIE } from "@/lib/session";
import { ensureAdminUser } from "@/lib/seed";
import User from "@/models/User";

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    await dbConnect();
    await ensureAdminUser();

    const admin = await User.findOne({ email: email.toLowerCase(), role: "admin" });
    if (!admin || !admin.passwordHash) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, admin.passwordHash);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = createSessionToken({
      sub: admin._id.toString(),
      role: "admin",
      email: admin.email,
      name: admin.name,
    });

    const response = NextResponse.json({ ok: true, role: "admin" });
    response.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Admin login failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
