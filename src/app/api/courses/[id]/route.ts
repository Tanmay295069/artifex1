import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import Course from "@/models/Course";

export async function PUT(request: Request, context: RouteContext<"/api/courses/[id]">) {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  try {
    const { id } = await context.params;
    const payload = await request.json();

    await dbConnect();
    const course = await Course.findByIdAndUpdate(id, payload, { new: true });

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    return NextResponse.json({ course });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update course";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext<"/api/courses/[id]">) {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  await dbConnect();

  const deleted = await Course.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ error: "Course not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
