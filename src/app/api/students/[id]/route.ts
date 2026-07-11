import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import Enrollment from "@/models/Enrollment";
import User from "@/models/User";

export async function DELETE(_request: Request, context: RouteContext<"/api/students/[id]">) {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  await dbConnect();

  await Enrollment.deleteMany({ userId: id });
  const deleted = await User.findOneAndDelete({ _id: id, role: "student" });

  if (!deleted) {
    return NextResponse.json({ error: "Student not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
