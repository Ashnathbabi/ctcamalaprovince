"use client";

import { useState } from "react";
import Link from "next/link";
import { passwordChangeError } from "@/lib/auth/password-rules";
import styles from "./change-password.module.css";

function EyeIcon({ hidden }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {hidden ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6A2 2 0 0 0 12 14a2 2 0 0 0 1.4-.6" />
          <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 3.5 10 7-.5 1.2-1.3 2.4-2.3 3.4" />
          <path d="M6.1 6.7C4.4 8 3.2 9.7 2 12c1.5 3.5 5 7 10 7 1.2 0 2.3-.2 3.3-.6" />
        </>
      ) : (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

function PasswordField({ id, label, value, onChange, autoComplete }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      <div className={styles.control}>
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          required
          maxLength={72}
        />
        <button
          className={styles.toggle}
          type="button"
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
        >
          <EyeIcon hidden={visible} />
        </button>
      </div>
    </div>
  );
}

export function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    setSuccess("");

    if (!currentPassword) {
      setError("Current password is incorrect.");
      return;
    }

    const ruleError = passwordChangeError(newPassword, confirmPassword);

    if (ruleError) {
      setError(ruleError);
      return;
    }

    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        setError(result?.error || "Unable to update the password.");
        return;
      }

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setSuccess("Your password has been updated.");
    } catch {
      setError("Unable to update the password.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className={styles.card}>
      <form className={styles.form} onSubmit={onSubmit}>
        <p className={styles.hint}>
          Use 8 to 72 characters with an uppercase letter, a lowercase letter, a number, and a
          special character.
        </p>
        {error ? (
          <p className={`${styles.message} ${styles.error}`} role="alert">
            {error}
          </p>
        ) : null}
        {success ? (
          <p className={`${styles.message} ${styles.success}`} role="status">
            {success}
          </p>
        ) : null}
        <PasswordField
          id="currentPassword"
          label="Current Password"
          value={currentPassword}
          onChange={setCurrentPassword}
          autoComplete="current-password"
        />
        <PasswordField
          id="newPassword"
          label="New Password"
          value={newPassword}
          onChange={setNewPassword}
          autoComplete="new-password"
        />
        <PasswordField
          id="confirmPassword"
          label="Confirm New Password"
          value={confirmPassword}
          onChange={setConfirmPassword}
          autoComplete="new-password"
        />
        <div className={styles.actions}>
          <button className={styles.save} type="submit" disabled={pending} aria-busy={pending}>
            {pending ? "Saving..." : "Save Changes"}
          </button>
          <Link className={styles.cancel} href="/admin/settings">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
