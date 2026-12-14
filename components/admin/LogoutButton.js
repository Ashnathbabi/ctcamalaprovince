"use client";

import { useFormStatus } from "react-dom";
import { logout } from "@/app/admin/(panel)/actions";
import { AdminIcon } from "./AdminIcon";
import styles from "./admin.module.css";

function LogoutSubmit() {
  const { pending } = useFormStatus();

  return (
    <button
      className={styles.logoutButton}
      type="submit"
      disabled={pending}
      aria-label="Logout"
      title="Logout"
    >
      <AdminIcon name="logout" />
      <span className={styles.logoutLabel}>{pending ? "Signing out" : "Logout"}</span>
    </button>
  );
}

export function LogoutButton() {
  return (
    <form className={styles.logoutForm} action={logout}>
      <LogoutSubmit />
    </form>
  );
}
