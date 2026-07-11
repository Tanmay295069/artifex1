import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import Enrollment from "@/models/Enrollment";

export async function PATCH(request: Request, context: RouteContext<"/api/progress/[courseId]">) {
  const auth = await requireRole("student");
  if ("error" in auth) return auth.error;

  const { courseId } = await context.params;
  const { progress } = await request.json();

  if (typeof progress !== "number" || progress < 0 || progress > 100) {
    return NextResponse.json({ error: "Progress must be 0-100" }, { status: 400 });
  }

  await dbConnect();

  const enrollment = await Enrollment.findOneAndUpdate(
    { userId: auth.session.sub, courseId },
    { progress },
    { new: true },
  );

  if (!enrollment) {
    return NextResponse.json({ error: "Enrollment not found" }, { status: 404 });
  }

  return NextResponse.json({ enrollment });
}
