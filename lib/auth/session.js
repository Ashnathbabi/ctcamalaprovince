import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { ADMIN_ROLE } from "./roles";

export async function requireAdministrator() {
  const session = await auth();

  if (!session?.user || session.user.role !== ADMIN_ROLE) {
    redirect("/admin/login");
  }

  return session;
}
