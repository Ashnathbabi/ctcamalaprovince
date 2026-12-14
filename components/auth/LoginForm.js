"use client";

import { useState } from "react";
import { useActionState } from "react";
import { authenticate } from "@/app/admin/login/actions";
import styles from "./login-form.module.css";

function FieldIcon({ name }) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {name === "user" ? (
        <>
          <circle cx="12" cy="8" r="3.2" />
          <path d="M5.5 19.2c1.2-3 3.4-4.5 6.5-4.5s5.3 1.5 6.5 4.5" />
        </>
      ) : null}
      {name === "lock" ? (
        <>
          <rect x="5.5" y="10.5" width="13" height="9" rx="2" />
          <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
        </>
      ) : null}
      {name === "eye" ? (
        <>
          <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
          <circle cx="12" cy="12" r="3" />
        </>
      ) : null}
      {name === "eye-off" ? (
        <>
          <path d="M3 3l18 18" />
          <path d="M10.6 10.6A2 2 0 0 0 12 14a2 2 0 0 0 1.4-.6" />
          <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.5 3.5 10 7-.5 1.2-1.3 2.4-2.3 3.4" />
          <path d="M6.1 6.7C4.4 8 3.2 9.7 2 12c1.5 3.5 5 7 10 7 1.2 0 2.3-.2 3.3-.6" />
        </>
      ) : null}
      {name === "enter" ? (
        <>
          <path d="M15 4h3.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H15" />
          <path d="M10 8l4 4-4 4" />
          <path d="M14 12H4" />
        </>
      ) : null}
    </svg>
  );
}

export function LoginForm({ callbackUrl }) {
  const [state, formAction, pending] = useActionState(authenticate, null);
  const [passwordVisible, setPasswordVisible] = useState(false);

  return (
    <form className={styles.form} action={formAction}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {state?.error ? (
        <p className={styles.error} role="alert">
          {state.error}
        </p>
      ) : null}
      <div className={styles.field}>
        <label className={styles.srOnly} htmlFor="email">
          Username
        </label>
        <span className={styles.leading}>
          <FieldIcon name="user" />
        </span>
        <input
          id="email"
          name="email"
          type="text"
          placeholder="Username"
          autoComplete="username"
          required
          maxLength={254}
        />
      </div>
      <div className={styles.field}>
        <label className={styles.srOnly} htmlFor="password">
          Password
        </label>
        <span className={styles.leading}>
          <FieldIcon name="lock" />
        </span>
        <input
          id="password"
          name="password"
          type={passwordVisible ? "text" : "password"}
          placeholder="Password"
          autoComplete="current-password"
          required
          minLength={8}
          maxLength={72}
        />
        <button
          className={styles.toggle}
          type="button"
          aria-label={passwordVisible ? "Hide password" : "Show password"}
          aria-pressed={passwordVisible}
          onClick={() => setPasswordVisible((current) => !current)}
        >
          <FieldIcon name={passwordVisible ? "eye-off" : "eye"} />
        </button>
      </div>
      <label className={styles.remember}>
        <input type="checkbox" name="remember" />
        <span>Remember me</span>
      </label>
      <button className={styles.submit} type="submit" disabled={pending} aria-busy={pending}>
        <span className={styles.submitInner}>
          <FieldIcon name="enter" />
          {pending ? "Signing in..." : "Sign In"}
        </span>
      </button>
    </form>
  );
}
