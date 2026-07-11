import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import Enrollment from "@/models/Enrollment";
import User from "@/models/User";

export async function GET() {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  await dbConnect();

  const students = await User.find({ role: "student" }).select("name phone createdAt").lean();
  const ids = students.map((s) => s._id);
  const enrollments = await Enrollment.find({ userId: { $in: ids } });

  const enrollmentMap = new Map<string, number>();
  for (const item of enrollments) {
    const key = item.userId.toString();
    enrollmentMap.set(key, (enrollmentMap.get(key) || 0) + 1);
  }

  const payload = students.map((student) => ({
    ...student,
    enrolledCourses: enrollmentMap.get(student._id.toString()) || 0,
  }));

  return NextResponse.json({ students: payload });
}
