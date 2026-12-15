import { NextResponse } from "next/server";
import { isRateLimited, recordFailure } from "@/lib/auth/rate-limit";
import { createEnquiry } from "@/lib/cms/records";

export const runtime = "nodejs";

function clientKey(request) {
  const forwarded = request.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0].trim() || "local";
  return `contact:${ip}`;
}

export async function POST(request) {
  const key = clientKey(request);
  if (isRateLimited(key)) {
    return NextResponse.redirect(new URL("/contact-us?error=limit", request.url), 303);
  }

  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.redirect(new URL("/contact-us?error=1", request.url), 303);
      }
    } catch {
      return NextResponse.redirect(new URL("/contact-us?error=1", request.url), 303);
    }
  }

  const form = await request.formData();
  const result = await createEnquiry({
    name: form.get("name"),
    email: form.get("email"),
    phone: form.get("phone"),
    subject: form.get("subject"),
    message: form.get("message"),
  });

  recordFailure(key);
  const status = result.ok ? "sent" : "error";
  return NextResponse.redirect(new URL(`/contact-us?${status}=1`, request.url), 303);
}
