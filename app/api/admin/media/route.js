import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { ADMIN_ROLE } from "@/lib/auth/roles";
import { removeUploadedFile, storeImageUpload } from "@/lib/cms/media";

export const runtime = "nodejs";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== ADMIN_ROLE) {
    return null;
  }
  return session;
}

export async function POST(request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");
    const stored = await storeImageUpload(file);
    return NextResponse.json(stored);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  await removeUploadedFile(body?.url);
  return NextResponse.json({ ok: true });
}
