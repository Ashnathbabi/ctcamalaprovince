"use client";

import { useEffect, useRef } from "react";
import styles from "./cms.module.css";

const commands = [
  ["bold", "Bold"],
  ["italic", "Italic"],
  ["underline", "Underline"],
  ["insertUnorderedList", "List"],
  ["insertOrderedList", "Numbered"],
];

export function RichTextEditor({ label, value, onChange }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!ref.current || document.activeElement === ref.current) return;
    if (ref.current.innerHTML !== (value || "")) {
      ref.current.innerHTML = value || "";
    }
  }, [value]);

  function apply(command) {
    ref.current?.focus();
    document.execCommand(command);
    onChange(ref.current?.innerHTML || "");
  }

  function addLink() {
    const href = window.prompt("Link URL");
    if (!href) return;
    ref.current?.focus();
    document.execCommand("createLink", false, href);
    onChange(ref.current?.innerHTML || "");
  }

  return (
    <div className={styles.field}>
      <span>{label}</span>
      <div className={styles.editorTools}>
        {commands.map(([command, name]) => (
          <button key={command} className={styles.secondary} type="button" onClick={() => apply(command)}>
            {name}
          </button>
        ))}
        <button className={styles.secondary} type="button" onClick={addLink}>
          Link
        </button>
      </div>
      <div
        ref={ref}
        className={styles.editor}
        contentEditable
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        onInput={(event) => onChange(event.currentTarget.innerHTML)}
      />
    </div>
  );
}
