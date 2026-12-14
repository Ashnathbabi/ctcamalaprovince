import { compare, hash } from "bcryptjs";
import { getPrisma } from "../db/prisma";
import { ADMIN_ROLE } from "./roles";
import { passwordChangeError } from "./password-rules";

const DUMMY_PASSWORD_HASH =
  "$2b$12$T3sT.gGRLDfJxdfLzOiPkOog7jymLyHApGpL9IaoyPhDyV9pcZYiG";

export async function changeAdministratorPassword({
  userId,
  email,
  currentPassword,
  newPassword,
  confirmPassword,
}) {
  if (typeof currentPassword !== "string" || currentPassword.length < 1) {
    return { error: "Current password is incorrect.", failed: true };
  }

  const ruleError = passwordChangeError(newPassword, confirmPassword);

  if (ruleError) {
    return { error: ruleError };
  }

  if (currentPassword === newPassword) {
    return { error: "New password must be different from the current password." };
  }

  const prisma = await getPrisma();

  if (!prisma || typeof userId !== "string" || typeof email !== "string") {
    return { error: "Unable to update the password." };
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, email: true, role: true, passwordHash: true },
  });
  const passwordMatches = await compare(
    currentPassword,
    user?.passwordHash || DUMMY_PASSWORD_HASH,
  );
  const canUpdate =
    user &&
    user.passwordHash &&
    user.role === ADMIN_ROLE &&
    user.email.toLowerCase() === email.toLowerCase() &&
    passwordMatches;

  if (!canUpdate) {
    return { error: "Current password is incorrect.", failed: true };
  }

  const passwordHash = await hash(newPassword, 12);
  const updated = await prisma.user.updateMany({
    where: { id: user.id, email: user.email, role: ADMIN_ROLE },
    data: { passwordHash },
  });

  if (updated.count !== 1) {
    return { error: "Unable to update the password." };
  }

  return { ok: true };
}
