"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveInstitutionCategoryAction } from "@/app/admin/(panel)/cms-actions";
import styles from "./cms.module.css";

export function CategoryCreator() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  return (
    <form
      className={styles.toolbar}
      onSubmit={async (event) => {
        event.preventDefault();
        const result = await saveInstitutionCategoryAction({ name });
        setMessage(result.message);
        if (result.ok) {
          setName("");
          router.refresh();
        }
      }}
    >
      <input value={name} onChange={(event) => setName(event.target.value)} placeholder="New category" required />
      <button className={styles.button} type="submit">Add category</button>
      {message ? <span>{message}</span> : null}
    </form>
  );
}
