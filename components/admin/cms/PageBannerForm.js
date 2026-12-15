"use client";

import { useState } from "react";
import { publishPageAction, saveDraftAction } from "@/app/admin/(panel)/cms-actions";
import { ImageField } from "./ImageField";
import styles from "./cms.module.css";

export function PageBannerForm({ slug, page }) {
  const [title, setTitle] = useState(page?.title || "");
  const [bannerImage, setBannerImage] = useState(page?.bannerImage || "");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function save() {
    setBusy(true);
    setNotice("");
    setError("");
    const saved = await saveDraftAction(slug, {
      title,
      subtitle: page?.subtitle || "",
      bannerImage,
      sections: page?.sections || [],
    });
    if (!saved.ok) {
      setBusy(false);
      setError(saved.message);
      return;
    }
    const published = await publishPageAction(slug);
    setBusy(false);
    if (!published.ok) {
      setError(published.message);
      return;
    }
    setNotice("Page header published.");
  }

  return (
    <div className={styles.panel}>
      {notice ? <div className={styles.notice}>{notice}</div> : null}
      {error ? <div className={`${styles.notice} ${styles.noticeError}`}>{error}</div> : null}
      <div className={styles.split}>
        <label className={styles.field}>
          <span>Page title</span>
          <input value={title} onChange={(event) => setTitle(event.target.value)} />
        </label>
        <ImageField label="Banner image" value={bannerImage} onChange={setBannerImage} />
      </div>
      <button className={styles.button} type="button" disabled={busy} onClick={save}>
        Save page header
      </button>
    </div>
  );
}
