"use client";

import { useState } from "react";
import Link from "next/link";
import { SECTION_LAYOUTS, layoutById } from "@/lib/cms/constants";
import { publishPageAction, saveDraftAction } from "@/app/admin/(panel)/cms-actions";
import { ImageField } from "./ImageField";
import { RichTextEditor } from "./RichTextEditor";
import styles from "./cms.module.css";

function blankItem(kind) {
  return {
    kind,
    title: "",
    subtitle: "",
    body: "",
    imageUrl: "",
    imageAlt: "",
    linkUrl: "",
    linkLabel: "",
    value: "",
    isEnabled: true,
  };
}

function blankSection(layout) {
  const definition = layoutById(layout);
  return {
    layout,
    title: "",
    subtitle: "",
    body: "",
    backgroundColor: "",
    textColor: "",
    imageUrl: "",
    imageAlt: "",
    linkUrl: "",
    linkLabel: "",
    align: layout === "image-text-right" ? "right" : "left",
    isEnabled: true,
    items: definition.repeats ? [blankItem(definition.itemKind || "item")] : [],
  };
}

const TEXT_LAYOUTS = new Set([
  "text",
  "heading",
  "custom",
  "image-text",
  "image-text-left",
  "image-text-right",
]);
const IMAGE_LAYOUTS = new Set(["image", "image-text", "image-text-left", "image-text-right"]);
const LINK_LAYOUTS = new Set(["image-text", "image-text-left", "image-text-right", "heading", "buttons"]);

export function SectionBuilder({ slug, page, previewHref, showBanner = true }) {
  const [title, setTitle] = useState(page.title || "");
  const [subtitle, setSubtitle] = useState(page.subtitle || "");
  const [bannerImage, setBannerImage] = useState(page.bannerImage || "");
  const [sections, setSections] = useState(page.sections || []);
  const [selected, setSelected] = useState(0);
  const [layoutToAdd, setLayoutToAdd] = useState("text");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [status, setStatus] = useState(page.status || "draft");
  const dragIndex = useState({ current: null })[0];

  const current = sections[selected] || null;

  function updateSection(index, patch) {
    setSections((items) => items.map((item, itemIndex) => (itemIndex === index ? { ...item, ...patch } : item)));
  }

  function updateItem(sectionIndex, itemIndex, patch) {
    setSections((items) =>
      items.map((section, index) => {
        if (index !== sectionIndex) return section;
        return {
          ...section,
          items: section.items.map((item, currentIndex) =>
            currentIndex === itemIndex ? { ...item, ...patch } : item,
          ),
        };
      }),
    );
  }

  function moveSection(from, to) {
    if (from === to || from == null || to == null) return;
    setSections((items) => {
      const next = items.slice();
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setSelected(to);
  }

  async function save(publish) {
    setBusy(true);
    setError("");
    setNotice("");
    const payload = { title, subtitle, bannerImage, sections };
    const saved = await saveDraftAction(slug, payload);
    if (!saved.ok) {
      setBusy(false);
      setError(saved.message);
      return;
    }
    if (!publish) {
      setBusy(false);
      setStatus("draft");
      setNotice(saved.message);
      return;
    }
    const published = await publishPageAction(slug);
    setBusy(false);
    if (!published.ok) {
      setStatus("draft");
      setError(published.message);
      return;
    }
    setStatus("published");
    setNotice(published.message);
  }

  return (
    <div>
      {notice ? <div className={styles.notice} role="status">{notice}</div> : null}
      {error ? <div className={`${styles.notice} ${styles.noticeError}`} role="alert">{error}</div> : null}
      <div className={styles.toolbar}>
        <span className={status === "published" ? styles.badge : `${styles.badge} ${styles.badgeDraft}`}>
          {status === "published" ? "Published" : "Draft"}
        </span>
        <button className={styles.secondary} type="button" disabled={busy} onClick={() => save(false)}>
          Save draft
        </button>
        <button className={styles.button} type="button" disabled={busy} onClick={() => save(true)}>
          Publish
        </button>
        <Link className={styles.secondary} href={previewHref} target="_blank">
          Preview
        </Link>
      </div>

      <div className={styles.layout}>
        <div className={styles.panel}>
          {showBanner ? (
            <div className={styles.formGrid}>
              <label className={styles.field}>
                <span>Page title</span>
                <input value={title} onChange={(event) => setTitle(event.target.value)} />
              </label>
              <label className={styles.field}>
                <span>Subtitle</span>
                <input value={subtitle} onChange={(event) => setSubtitle(event.target.value)} />
              </label>
              <ImageField label="Banner image" value={bannerImage} onChange={setBannerImage} />
            </div>
          ) : null}
          <div className={styles.toolbar}>
            <select value={layoutToAdd} onChange={(event) => setLayoutToAdd(event.target.value)}>
              {SECTION_LAYOUTS.map((layout) => (
                <option key={layout.id} value={layout.id}>
                  {layout.label}
                </option>
              ))}
            </select>
            <button
              className={styles.button}
              type="button"
              onClick={() => {
                setSections((items) => [...items, blankSection(layoutToAdd)]);
                setSelected(sections.length);
              }}
            >
              Add section
            </button>
          </div>
          <div className={styles.sectionList}>
            {sections.map((section, index) => (
              <div
                key={`${section.layout}-${index}`}
                className={`${styles.sectionCard} ${selected === index ? styles.sectionCardActive : ""}`}
                draggable
                onDragStart={() => {
                  dragIndex.current = index;
                }}
                onDragOver={(event) => event.preventDefault()}
                onDrop={() => moveSection(dragIndex.current, index)}
              >
                <button className={styles.handle} type="button" aria-label="Drag to reorder">
                  ⋮⋮
                </button>
                <button className={styles.sectionMeta} type="button" onClick={() => setSelected(index)}>
                  <strong>{section.title || layoutById(section.layout).label}</strong>
                  <span>{section.isEnabled ? layoutById(section.layout).label : "Hidden"}</span>
                </button>
                <div className={styles.rowActions}>
                  <button
                    className={styles.ghost}
                    type="button"
                    onClick={() => updateSection(index, { isEnabled: !section.isEnabled })}
                  >
                    {section.isEnabled ? "Hide" : "Show"}
                  </button>
                  <button className={styles.ghost} type="button" onClick={() => setPendingDelete(index)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
            {sections.length === 0 ? <p>Add a section to start building this page.</p> : null}
          </div>
        </div>

        <div className={styles.panel}>
          {current ? (
            <SectionFields
              section={current}
              onChange={(patch) => updateSection(selected, patch)}
              onItem={(itemIndex, patch) => updateItem(selected, itemIndex, patch)}
              onAddItem={() =>
                updateSection(selected, {
                  items: [...(current.items || []), blankItem(layoutById(current.layout).itemKind || "item")],
                })
              }
              onRemoveItem={(itemIndex) =>
                updateSection(selected, {
                  items: current.items.filter((_, index) => index !== itemIndex),
                })
              }
              onMoveItem={(itemIndex, direction) => {
                const next = current.items.slice();
                const target = itemIndex + direction;
                if (target < 0 || target >= next.length) return;
                const [moved] = next.splice(itemIndex, 1);
                next.splice(target, 0, moved);
                updateSection(selected, { items: next });
              }}
            />
          ) : (
            <p>Select a section to edit its content.</p>
          )}
        </div>
      </div>

      {pendingDelete != null ? (
        <div className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby="delete-section-title">
          <div className={styles.dialogCard}>
            <h2 id="delete-section-title">Delete this section?</h2>
            <p>This removes the section from the draft. Publish to update the live page.</p>
            <div className={styles.toolbar}>
              <button
                className={styles.danger}
                type="button"
                onClick={() => {
                  setSections((items) => items.filter((_, index) => index !== pendingDelete));
                  setSelected(0);
                  setPendingDelete(null);
                }}
              >
                Delete section
              </button>
              <button className={styles.secondary} type="button" onClick={() => setPendingDelete(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SectionFields({ section, onChange, onItem, onAddItem, onRemoveItem, onMoveItem }) {
  const definition = layoutById(section.layout);
  const showTitle = section.layout !== "text";
  return (
    <div className={styles.formGrid}>
      <label className={styles.field}>
        <span>Layout</span>
        <select
          value={section.layout}
          onChange={(event) => onChange({ layout: event.target.value, align: event.target.value === "image-text-right" ? "right" : section.align })}
        >
          {SECTION_LAYOUTS.map((layout) => (
            <option key={layout.id} value={layout.id}>
              {layout.label}
            </option>
          ))}
        </select>
      </label>
      {showTitle ? (
        <label className={styles.field}>
          <span>Heading</span>
          <input value={section.title} onChange={(event) => onChange({ title: event.target.value })} />
        </label>
      ) : null}
      <label className={styles.field}>
        <span>Subtitle</span>
        <input value={section.subtitle} onChange={(event) => onChange({ subtitle: event.target.value })} />
      </label>
      {TEXT_LAYOUTS.has(section.layout) ? (
        <RichTextEditor label="Description" value={section.body} onChange={(body) => onChange({ body })} />
      ) : null}
      {IMAGE_LAYOUTS.has(section.layout) ? (
        <>
          <ImageField label="Section image" value={section.imageUrl} onChange={(imageUrl) => onChange({ imageUrl })} />
          <label className={styles.field}>
            <span>Image description</span>
            <input value={section.imageAlt} onChange={(event) => onChange({ imageAlt: event.target.value })} />
          </label>
        </>
      ) : null}
      {(section.layout === "image-text" || section.layout.startsWith("image-text")) ? (
        <label className={styles.field}>
          <span>Image position</span>
          <select value={section.align === "right" ? "right" : "left"} onChange={(event) => onChange({ align: event.target.value })}>
            <option value="left">Image left</option>
            <option value="right">Image right</option>
          </select>
        </label>
      ) : null}
      {LINK_LAYOUTS.has(section.layout) ? (
        <div className={styles.split}>
          <label className={styles.field}>
            <span>Button label</span>
            <input value={section.linkLabel} onChange={(event) => onChange({ linkLabel: event.target.value })} />
          </label>
          <label className={styles.field}>
            <span>Button link</span>
            <input value={section.linkUrl} onChange={(event) => onChange({ linkUrl: event.target.value })} />
          </label>
        </div>
      ) : null}
      <div className={styles.split}>
        <label className={styles.field}>
          <span>Background color</span>
          <input type="color" value={section.backgroundColor || "#ffffff"} onChange={(event) => onChange({ backgroundColor: event.target.value })} />
          <button className={styles.ghost} type="button" onClick={() => onChange({ backgroundColor: "" })}>
            Use default background
          </button>
        </label>
        <label className={styles.field}>
          <span>Text color</span>
          <input type="color" value={section.textColor || "#333333"} onChange={(event) => onChange({ textColor: event.target.value })} />
          <button className={styles.ghost} type="button" onClick={() => onChange({ textColor: "" })}>
            Use default text color
          </button>
        </label>
      </div>
      <label className={styles.check}>
        <input
          type="checkbox"
          checked={section.isEnabled !== false}
          onChange={(event) => onChange({ isEnabled: event.target.checked })}
        />
        Show this section
      </label>
      {definition.repeats ? (
        <div className={styles.formGrid}>
          <div className={styles.toolbar}>
            <strong>Section items</strong>
            <button className={styles.secondary} type="button" onClick={onAddItem}>
              Add item
            </button>
          </div>
          {(section.items || []).map((item, index) => (
            <ItemFields
              key={`${item.kind}-${index}`}
              item={item}
              layout={section.layout}
              onChange={(patch) => onItem(index, patch)}
              onRemove={() => onRemoveItem(index)}
              onUp={() => onMoveItem(index, -1)}
              onDown={() => onMoveItem(index, 1)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ItemFields({ item, layout, onChange, onRemove, onUp, onDown }) {
  const showImage = ["slide", "image", "card", "member"].includes(item.kind) || ["hero-slider", "images", "gallery", "cards", "icon-cards", "news-cards", "team"].includes(layout);
  const showStat = layout === "stats" || item.kind === "stat";
  const showButton = layout === "buttons" || item.kind === "button";
  return (
    <div className={styles.itemCard}>
      <div className={styles.toolbar}>
        <button className={styles.secondary} type="button" onClick={onUp}>Up</button>
        <button className={styles.secondary} type="button" onClick={onDown}>Down</button>
        <button className={styles.danger} type="button" onClick={onRemove}>Delete item</button>
      </div>
      {!showStat && !showButton ? (
        <label className={styles.field}>
          <span>Title</span>
          <input value={item.title || ""} onChange={(event) => onChange({ title: event.target.value })} />
        </label>
      ) : null}
      {layout === "team" ? (
        <label className={styles.field}>
          <span>Designation</span>
          <input value={item.subtitle || ""} onChange={(event) => onChange({ subtitle: event.target.value })} />
        </label>
      ) : null}
      {["cards", "icon-cards", "news-cards"].includes(layout) ? (
        <label className={styles.field}>
          <span>Description</span>
          <textarea value={item.body || ""} onChange={(event) => onChange({ body: event.target.value })} />
        </label>
      ) : null}
      {showStat ? (
        <>
          <label className={styles.field}>
            <span>Label</span>
            <input value={item.title || ""} onChange={(event) => onChange({ title: event.target.value })} />
          </label>
          <label className={styles.field}>
            <span>Number</span>
            <input value={item.value || ""} onChange={(event) => onChange({ value: event.target.value })} />
          </label>
        </>
      ) : null}
      {showImage ? (
        <>
          <ImageField label="Image" value={item.imageUrl || ""} onChange={(imageUrl) => onChange({ imageUrl })} />
          <label className={styles.field}>
            <span>Alt text</span>
            <input value={item.imageAlt || ""} onChange={(event) => onChange({ imageAlt: event.target.value })} />
          </label>
        </>
      ) : null}
      {["images", "gallery"].includes(layout) ? (
        <label className={styles.field}>
          <span>Caption</span>
          <input value={item.subtitle || ""} onChange={(event) => onChange({ subtitle: event.target.value })} />
        </label>
      ) : null}
      {showButton || ["cards", "icon-cards", "news-cards"].includes(layout) ? (
        <div className={styles.split}>
          <label className={styles.field}>
            <span>Link label</span>
            <input value={item.linkLabel || ""} onChange={(event) => onChange({ linkLabel: event.target.value })} />
          </label>
          <label className={styles.field}>
            <span>Link URL</span>
            <input value={item.linkUrl || ""} onChange={(event) => onChange({ linkUrl: event.target.value })} />
          </label>
        </div>
      ) : null}
      {layout === "team" ? (
        <label className={styles.field}>
          <span>Card style</span>
          <select value={item.value || "administrator"} onChange={(event) => onChange({ value: event.target.value, linkLabel: event.target.value === "teams" ? "teams-image" : "administrator-image" })}>
            <option value="administrator">Administrator</option>
            <option value="teams">Team</option>
          </select>
        </label>
      ) : null}
      <label className={styles.check}>
        <input type="checkbox" checked={item.isEnabled !== false} onChange={(event) => onChange({ isEnabled: event.target.checked })} />
        Enabled
      </label>
    </div>
  );
}
