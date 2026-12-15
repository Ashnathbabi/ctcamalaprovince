"use client";

import { useState } from "react";
import { uploadImage } from "./upload";
import styles from "./cms.module.css";

export function ImageField({ label = "Image", value, onChange }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFile(event) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadImage(file));
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <label className={styles.field}>
      <span>{label}</span>
      {value ? <img className={styles.preview} src={value} alt="" /> : null}
      <input type="file" accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp" onChange={onFile} />
      {busy ? <small>Uploading…</small> : null}
      {error ? <small>{error}</small> : null}
      {value ? (
        <button className={styles.ghost} type="button" onClick={() => onChange("")}>
          Remove image
        </button>
      ) : null}
    </label>
  );
}

export function MultiImageField({ label = "Images", values, onChange }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onFile(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;
    setBusy(true);
    setError("");
    try {
      const uploaded = [];
      for (const file of files) {
        uploaded.push(await uploadImage(file));
      }
      onChange([...(values || []), ...uploaded.map((url) => ({ url, alt: "", caption: "" }))]);
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={styles.field}>
      <span>{label}</span>
      <input
        type="file"
        accept="image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp"
        multiple
        onChange={onFile}
      />
      {busy ? <small>Uploading…</small> : null}
      {error ? <small>{error}</small> : null}
      <div className={styles.sectionList}>
        {(values || []).map((image, index) => (
          <div className={styles.itemCard} key={`${image.url}-${index}`}>
            <img className={styles.preview} src={image.url} alt="" />
            <input
              value={image.alt || ""}
              placeholder="Alt text"
              onChange={(event) => {
                const next = values.slice();
                next[index] = { ...image, alt: event.target.value };
                onChange(next);
              }}
            />
            <input
              value={image.caption || ""}
              placeholder="Caption"
              onChange={(event) => {
                const next = values.slice();
                next[index] = { ...image, caption: event.target.value };
                onChange(next);
              }}
            />
            <button
              className={styles.danger}
              type="button"
              onClick={() => onChange(values.filter((_, itemIndex) => itemIndex !== index))}
            >
              Delete image
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
