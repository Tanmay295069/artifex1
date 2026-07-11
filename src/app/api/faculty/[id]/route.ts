import { NextResponse } from "next/server";
import { requireRole } from "@/lib/auth-helpers";
import dbConnect from "@/lib/mongodb";
import Faculty from "@/models/Faculty";

export async function PUT(request: Request, context: RouteContext<"/api/faculty/[id]">) {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  try {
    const { id } = await context.params;
    const payload = await request.json();

    await dbConnect();
    const faculty = await Faculty.findByIdAndUpdate(id, payload, { new: true });

    if (!faculty) {
      return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
    }

    return NextResponse.json({ faculty });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update faculty";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext<"/api/faculty/[id]">) {
  const auth = await requireRole("admin");
  if ("error" in auth) return auth.error;

  const { id } = await context.params;
  await dbConnect();

  const deleted = await Faculty.findByIdAndDelete(id);
  if (!deleted) {
    return NextResponse.json({ error: "Faculty not found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
