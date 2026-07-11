import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import { ensureSeedData } from "@/lib/seed";
import Course from "@/models/Course";

export async function GET() {
  await dbConnect();
  await ensureSeedData();
  const courses = await Course.find().sort({ createdAt: -1 });
  return NextResponse.json({ courses });
}

export async function POST(request: Request) {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  try {
    const payload = await request.json();
    await dbConnect();
    const course = await Course.create(payload);
    return NextResponse.json({ course }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create course";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
