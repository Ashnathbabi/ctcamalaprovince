"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  deleteGalleryCategoryAction,
  deleteGalleryImageAction,
  reorderGalleryAction,
  saveGalleryCategoryAction,
  saveGalleryImageAction,
  saveGalleryImagesAction,
} from "@/app/admin/(panel)/cms-actions";
import { ImageField } from "./ImageField";
import { uploadImage } from "./upload";
import styles from "./cms.module.css";

const PAGE_SIZE = 8;

export function GalleryManager({ board }) {
  const router = useRouter();
  const [categories, setCategories] = useState(board.categories);
  const [images, setImages] = useState(board.images);
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [categoryForm, setCategoryForm] = useState({ name: "", description: "", isActive: true });
  const [editing, setEditing] = useState(null);
  const dragIndex = useState({ current: null })[0];

  useEffect(() => {
    setImages(board.images);
    setCategories(board.categories);
  }, [board]);

  const filtered = useMemo(() => {
    return images.filter((image) => {
      const matchesQuery = !query || `${image.title} ${image.caption} ${image.alt}`.toLowerCase().includes(query.toLowerCase());
      const matchesCategory =
        !categoryFilter ||
        (categoryFilter === "index" ? image.showOnIndex : image.categoryId === categoryFilter);
      const matchesStatus = !status || (status === "enabled" ? image.isEnabled : !image.isEnabled);
      return matchesQuery && matchesCategory && matchesStatus;
    });
  }, [images, query, categoryFilter, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  async function run(work) {
    setError("");
    setNotice("");
    const result = await work();
    if (!result?.ok) {
      setError(result?.message || "The change could not be saved.");
      return;
    }
    setNotice(result.message);
    router.refresh();
  }

  async function uploadMany(event) {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;
    try {
      const created = [];
      for (const file of files) {
        const url = await uploadImage(file);
        created.push({
          url,
          title: file.name.replace(/\.[^.]+$/, ""),
          alt: "",
          caption: "",
          description: "",
          categoryId: categoryFilter && categoryFilter !== "index" ? categoryFilter : "",
          showOnIndex: categoryFilter === "index" || !categoryFilter,
          isEnabled: true,
          sortOrder: images.length + created.length,
        });
      }
      await run(() => saveGalleryImagesAction(created));
    } catch (uploadError) {
      setError(uploadError.message);
    }
  }

  return (
    <div className={styles.formGrid}>
      {notice ? <div className={styles.notice}>{notice}</div> : null}
      {error ? <div className={`${styles.notice} ${styles.noticeError}`}>{error}</div> : null}

      <div className={styles.panel}>
        <h2>Categories</h2>
        <div className={styles.split}>
          <label className={styles.field}>
            <span>Category name</span>
            <input value={categoryForm.name} onChange={(event) => setCategoryForm({ ...categoryForm, name: event.target.value })} />
          </label>
          <label className={styles.field}>
            <span>Description</span>
            <input value={categoryForm.description} onChange={(event) => setCategoryForm({ ...categoryForm, description: event.target.value })} />
          </label>
        </div>
        <button
          className={styles.button}
          type="button"
          onClick={() => run(async () => {
            const result = await saveGalleryCategoryAction(categoryForm);
            if (result.ok) setCategoryForm({ name: "", description: "", isActive: true });
            return result;
          })}
        >
          {categoryForm.id ? "Update category" : "Add category"}
        </button>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Name</th>
                <th>Images</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.id}>
                  <td>{category.name}</td>
                  <td>{category.imageCount}</td>
                  <td>{category.isActive ? "Active" : "Hidden"}</td>
                  <td className={styles.rowActions}>
                    <button className={styles.secondary} type="button" onClick={() => setCategoryForm(category)}>Edit</button>
                    <button
                      className={styles.danger}
                      type="button"
                      onClick={() => {
                        if (!window.confirm("Delete this category and its images?")) return;
                        run(() => deleteGalleryCategoryAction(category.id));
                        setCategories((items) => items.filter((item) => item.id !== category.id));
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={styles.panel}>
        <h2>Images</h2>
        <div className={styles.search}>
          <input value={query} placeholder="Search images" onChange={(event) => { setQuery(event.target.value); setPage(1); }} />
          <select value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setPage(1); }}>
            <option value="">All images</option>
            <option value="index">Gallery home</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>{category.name}</option>
            ))}
          </select>
          <select value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }}>
            <option value="">Any status</option>
            <option value="enabled">Enabled</option>
            <option value="disabled">Disabled</option>
          </select>
          <label className={styles.secondary}>
            Upload images
            <input type="file" accept="image/jpeg,image/png,image/webp" multiple hidden onChange={uploadMany} />
          </label>
        </div>
        <div className={styles.sectionList}>
          {visible.map((image, index) => (
            <article
              key={image.id}
              className={styles.itemCard}
              draggable
              onDragStart={() => {
                dragIndex.current = (page - 1) * PAGE_SIZE + index;
              }}
              onDragOver={(event) => event.preventDefault()}
              onDrop={() => {
                const from = dragIndex.current;
                const to = (page - 1) * PAGE_SIZE + index;
                const fromId = filtered[from]?.id;
                const toId = filtered[to]?.id;
                if (!fromId || !toId || fromId === toId) return;
                const next = images.slice();
                const fromIndex = next.findIndex((item) => item.id === fromId);
                const toIndex = next.findIndex((item) => item.id === toId);
                const [moved] = next.splice(fromIndex, 1);
                next.splice(toIndex, 0, moved);
                setImages(next);
                run(() => reorderGalleryAction(next.map((item) => item.id)));
              }}
            >
              <img className={styles.preview} src={image.url} alt="" />
              <strong>{image.title || "Untitled image"}</strong>
              <span>{image.caption}</span>
              <div className={styles.rowActions}>
                <button className={styles.secondary} type="button" onClick={() => setEditing(image)}>Edit</button>
                <button
                  className={styles.ghost}
                  type="button"
                  onClick={() => run(() => saveGalleryImageAction({ ...image, isEnabled: !image.isEnabled }))}
                >
                  {image.isEnabled ? "Disable" : "Enable"}
                </button>
                <button
                  className={styles.danger}
                  type="button"
                  onClick={() => {
                    if (!window.confirm("Delete this image?")) return;
                    setImages((items) => items.filter((item) => item.id !== image.id));
                    run(() => deleteGalleryImageAction(image.id));
                  }}
                >
                  Delete
                </button>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.pager}>
          <button className={styles.secondary} type="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button className={styles.secondary} type="button" disabled={page >= pages} onClick={() => setPage((current) => current + 1)}>Next</button>
        </div>
      </div>

      {editing ? (
        <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="image-editor-title">
          <div className={`${styles.dialogCard} ${styles.formGrid}`}>
            <h2 id="image-editor-title">Edit image</h2>
            <label className={styles.field}>
              <span>Title</span>
              <input value={editing.title} onChange={(event) => setEditing({ ...editing, title: event.target.value })} />
            </label>
            <label className={styles.field}>
              <span>Caption</span>
              <input value={editing.caption} onChange={(event) => setEditing({ ...editing, caption: event.target.value })} />
            </label>
            <label className={styles.field}>
              <span>Description</span>
              <textarea value={editing.description} onChange={(event) => setEditing({ ...editing, description: event.target.value })} />
            </label>
            <label className={styles.field}>
              <span>Category</span>
              <select value={editing.categoryId || ""} onChange={(event) => setEditing({ ...editing, categoryId: event.target.value })}>
                <option value="">Gallery home only</option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>{category.name}</option>
                ))}
              </select>
            </label>
            <ImageField label="Replace image" value={editing.url} onChange={(url) => setEditing({ ...editing, url })} />
            <label className={styles.check}>
              <input type="checkbox" checked={editing.showOnIndex} onChange={(event) => setEditing({ ...editing, showOnIndex: event.target.checked })} />
              Show on the gallery home page
            </label>
            <label className={styles.check}>
              <input type="checkbox" checked={editing.isEnabled} onChange={(event) => setEditing({ ...editing, isEnabled: event.target.checked })} />
              Enabled
            </label>
            <div className={styles.toolbar}>
              <button className={styles.button} type="button" onClick={() => run(async () => {
                const result = await saveGalleryImageAction(editing);
                if (result.ok) setEditing(null);
                return result;
              })}>Save image</button>
              <button className={styles.secondary} type="button" onClick={() => setEditing(null)}>Cancel</button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
