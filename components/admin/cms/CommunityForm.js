"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveCommunityAction } from "@/app/admin/(panel)/cms-actions";
import { ImageField, MultiImageField } from "./ImageField";
import { RichTextEditor } from "./RichTextEditor";
import styles from "./cms.module.css";

const empty = {
  name: "",
  description: "",
  address: "",
  phone: "",
  email: "",
  establishedOn: "",
  imageUrl: "",
  sortOrder: 0,
  isActive: true,
  images: [],
};

export function CommunityForm({ community }) {
  const router = useRouter();
  const [form, setForm] = useState(community || empty);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function set(patch) {
    setForm((current) => ({ ...current, ...patch }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const result = await saveCommunityAction(form);
    setBusy(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setMessage(result.message);
    router.push("/admin/communities");
    router.refresh();
  }

  return (
    <form className={styles.formGrid} onSubmit={onSubmit}>
      {message ? <div className={styles.notice}>{message}</div> : null}
      {error ? <div className={`${styles.notice} ${styles.noticeError}`}>{error}</div> : null}
      <label className={styles.field}>
        <span>Community name</span>
        <input value={form.name} onChange={(event) => set({ name: event.target.value })} required />
      </label>
      <div className={styles.split}>
        <label className={styles.field}>
          <span>Established date</span>
          <input value={form.establishedOn || ""} onChange={(event) => set({ establishedOn: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Display order</span>
          <input type="number" value={form.sortOrder} onChange={(event) => set({ sortOrder: Number(event.target.value) })} />
        </label>
      </div>
      <RichTextEditor label="Description" value={form.description} onChange={(description) => set({ description })} />
      <label className={styles.field}>
        <span>Address</span>
        <textarea value={form.address || ""} onChange={(event) => set({ address: event.target.value })} />
      </label>
      <div className={styles.split}>
        <label className={styles.field}>
          <span>Phone</span>
          <input value={form.phone || ""} onChange={(event) => set({ phone: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Email</span>
          <input type="email" value={form.email || ""} onChange={(event) => set({ email: event.target.value })} />
        </label>
      </div>
      <ImageField label="Community image" value={form.imageUrl} onChange={(imageUrl) => set({ imageUrl })} />
      <MultiImageField label="Additional images" values={form.images} onChange={(images) => set({ images })} />
      <label className={styles.check}>
        <input type="checkbox" checked={form.isActive !== false} onChange={(event) => set({ isActive: event.target.checked })} />
        Active
      </label>
      <button className={styles.button} type="submit" disabled={busy}>Save community</button>
    </form>
  );
}
