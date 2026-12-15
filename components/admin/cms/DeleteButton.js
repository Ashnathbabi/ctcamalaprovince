"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./cms.module.css";

export function DeleteButton({ id, action, label = "Delete", message = "Delete this record?" }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);

  return (
    <button
      className={styles.danger}
      type="button"
      disabled={pending}
      onClick={async () => {
        if (!window.confirm(message)) return;
        setPending(true);
        const result = await action(id);
        setPending(false);
        if (!result?.ok) {
          window.alert(result?.message || "The record could not be deleted.");
          return;
        }
        router.refresh();
      }}
    >
      {label}
    </button>
  );
}
