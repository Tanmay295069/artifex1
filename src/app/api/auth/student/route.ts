import { NextResponse } from "next/server";
import User from "@/models/User";
import { createSessionToken, SESSION_COOKIE } from "@/lib/session";
import { verifyFirebaseIdToken } from "@/lib/firebase-admin";
import dbConnect from "@/lib/mongodb";
import { ensureSeedData } from "@/lib/seed";

export async function POST(request: Request) {
  try {
    const { idToken, name } = await request.json();

    if (!idToken) {
      return NextResponse.json({ error: "idToken is required" }, { status: 400 });
    }

    const decoded = await verifyFirebaseIdToken(idToken);
    if (!decoded.phone_number) {
      return NextResponse.json({ error: "Phone number not found in token" }, { status: 400 });
    }

    await dbConnect();
    await ensureSeedData();

    const user = await User.findOneAndUpdate(
      { phone: decoded.phone_number },
      {
        $set: {
          phone: decoded.phone_number,
          name: name || decoded.name || "Artifex Student",
          role: "student",
        },
      },
      { new: true, upsert: true },
    );

    const sessionToken = createSessionToken({
      sub: user._id.toString(),
      role: "student",
      phone: user.phone,
      name: user.name,
    });

    const response = NextResponse.json({ ok: true, role: "student" });
    response.cookies.set(SESSION_COOKIE, sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Login failed";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
