import { auth } from "@/auth";
import { changeAdministratorPassword } from "@/lib/auth/password";
import { clearAttempts, isRateLimited, recordFailure } from "@/lib/auth/rate-limit";
import { ADMIN_ROLE } from "@/lib/auth/roles";

function denied(status, error) {
  return Response.json({ error }, { status });
}

function sameOrigin(request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");

  if (!origin || !host) {
    return false;
  }

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request) {
  const session = await auth();
  const user = session?.user;

  if (!user?.id || !user.email || user.role !== ADMIN_ROLE) {
    return denied(401, "You must be signed in as an administrator.");
  }

  if (!sameOrigin(request)) {
    return denied(403, "Unable to update the password.");
  }

  const attemptKey = `password:${user.id}`;

  if (isRateLimited(attemptKey)) {
    return denied(429, "Too many attempts. Try again later.");
  }

  let body;

  try {
    body = await request.json();
  } catch {
    return denied(400, "Unable to update the password.");
  }

  try {
    const result = await changeAdministratorPassword({
      userId: user.id,
      email: user.email,
      currentPassword: body?.currentPassword,
      newPassword: body?.newPassword,
      confirmPassword: body?.confirmPassword,
    });

    if (result.failed) {
      recordFailure(attemptKey);
    }

    if (result.error) {
      return denied(400, result.error);
    }

    clearAttempts(attemptKey);
    return Response.json({ ok: true });
  } catch {
    return denied(500, "Unable to update the password.");
  }
}
