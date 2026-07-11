import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";
import Enrollment from "@/models/Enrollment";

export async function POST(_request: Request, context: RouteContext<"/api/courses/[id]/join">) {
  const auth = await requireRole("student");
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  await dbConnect();

  const course = await Course.findById(id);
  if (!course) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  const enrollment = await Enrollment.findOneAndUpdate(
    { userId: auth.session.sub, courseId: course._id },
    { $setOnInsert: { progress: 0 } },
    { new: true, upsert: true },
  );

  return NextResponse.json({ enrollment, course });
}
