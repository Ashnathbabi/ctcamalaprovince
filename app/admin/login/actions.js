"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { signIn } from "@/auth";
import { adminPathFromLocation, safeAdminPath } from "@/lib/auth/paths";
import { clearAttempts, isRateLimited, recordFailure } from "@/lib/auth/rate-limit";

function isRedirectError(error) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string" &&
    error.digest.startsWith("NEXT_REDIRECT")
  );
}

export async function authenticate(_previousState, formData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const headerStore = await headers();
  const forwardedFor = headerStore.get("x-forwarded-for")?.split(",")[0]?.trim();
  const rateKey = `${forwardedFor || "local"}:${email.trim().toLowerCase()}`;

  if (isRateLimited(rateKey)) {
    return { error: "Too many attempts. Try again later." };
  }

  try {
    const destination = await signIn("credentials", {
      email,
      password,
      redirectTo: safeAdminPath(formData.get("callbackUrl")),
      redirect: false,
    });
    const nextPath = adminPathFromLocation(destination);

    if (!nextPath) {
      recordFailure(rateKey);
      return { error: "Invalid username or password." };
    }

    clearAttempts(rateKey);
    redirect(nextPath);
  } catch (error) {
    if (isRedirectError(error)) {
      throw error;
    }

    recordFailure(rateKey);

    if (error instanceof AuthError || error?.type === "CredentialsSignin") {
      return { error: "Invalid username or password." };
    }

    return { error: "Unable to sign in. Try again." };
  }
}
