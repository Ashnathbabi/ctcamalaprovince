"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveInstitutionAction } from "@/app/admin/(panel)/cms-actions";
import { ImageField, MultiImageField } from "./ImageField";
import { RichTextEditor } from "./RichTextEditor";
import styles from "./cms.module.css";

const empty = {
  name: "",
  categoryId: "",
  description: "",
  address: "",
  phone: "",
  email: "",
  websiteUrl: "",
  imageUrl: "",
  coverImage: "",
  venue: "",
  sortOrder: 0,
  isActive: true,
  images: [],
};

export function InstitutionForm({ categories, institution }) {
  const router = useRouter();
  const [form, setForm] = useState(institution || { ...empty, categoryId: categories[0]?.id || "" });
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
    setMessage("");
    const result = await saveInstitutionAction(form);
    setBusy(false);
    if (!result.ok) {
      setError(result.message);
      return;
    }
    setMessage(result.message);
    router.push("/admin/institutions");
    router.refresh();
  }

  return (
    <form className={styles.formGrid} onSubmit={onSubmit}>
      {message ? <div className={styles.notice}>{message}</div> : null}
      {error ? <div className={`${styles.notice} ${styles.noticeError}`}>{error}</div> : null}
      <label className={styles.field}>
        <span>Institution name</span>
        <input value={form.name} onChange={(event) => set({ name: event.target.value })} required />
      </label>
      <label className={styles.field}>
        <span>Category</span>
        <select value={form.categoryId} onChange={(event) => set({ categoryId: event.target.value })}>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>{category.name}</option>
          ))}
        </select>
      </label>
      <RichTextEditor label="Description" value={form.description} onChange={(description) => set({ description })} />
      <div className={styles.split}>
        <label className={styles.field}>
          <span>Venue</span>
          <input value={form.venue || ""} onChange={(event) => set({ venue: event.target.value })} />
        </label>
        <label className={styles.field}>
          <span>Display order</span>
          <input type="number" value={form.sortOrder} onChange={(event) => set({ sortOrder: Number(event.target.value) })} />
        </label>
      </div>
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
      <label className={styles.field}>
        <span>Website URL</span>
        <input value={form.websiteUrl || ""} onChange={(event) => set({ websiteUrl: event.target.value })} />
      </label>
      <ImageField label="Card image" value={form.imageUrl} onChange={(imageUrl) => set({ imageUrl })} />
      <ImageField label="Detail image" value={form.coverImage} onChange={(coverImage) => set({ coverImage })} />
      <MultiImageField label="Gallery" values={form.images} onChange={(images) => set({ images })} />
      <label className={styles.check}>
        <input type="checkbox" checked={form.isActive !== false} onChange={(event) => set({ isActive: event.target.checked })} />
        Active
      </label>
      <button className={styles.button} type="submit" disabled={busy}>Save institution</button>
    </form>
  );
}
