import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import Faculty from "@/models/Faculty";

export async function GET() {
  await dbConnect();
  const faculty = await Faculty.find().sort({ createdAt: -1 });
  return NextResponse.json({ faculty });
}

export async function POST(request: Request) {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  try {
    const payload = await request.json();
    await dbConnect();
    const item = await Faculty.create(payload);
    return NextResponse.json({ faculty: item }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not create faculty";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
