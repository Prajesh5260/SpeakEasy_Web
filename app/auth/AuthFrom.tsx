"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./auth.module.css";

type FieldName = "name" | "email" | "password" | "confirm";
type FormErrors = Partial<Record<FieldName, string>>;

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isRegister = mode === "register";
  const [show, setShow] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const nextErrors: FormErrors = {};
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const confirm = String(data.get("confirm") ?? "");
    const emailInput = form.elements.namedItem("email");

    if (isRegister && !name) {
      nextErrors.name = "Enter your full name.";
    }
    if (!email) {
      nextErrors.email = "Enter your work email.";
    } else if (
      emailInput instanceof HTMLInputElement &&
      emailInput.validity.typeMismatch
    ) {
      nextErrors.email = "Enter a valid email address, such as name@example.com.";
    }
    if (!password) {
      nextErrors.password = "Enter your password.";
    } else if (isRegister && password.length < 8) {
      nextErrors.password = "Use at least 8 characters.";
    }
    if (isRegister && !confirm) {
      nextErrors.confirm = "Confirm your password.";
    } else if (isRegister && password !== confirm) {
      nextErrors.confirm = "Passwords do not match. Type them again.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setMessage("");
      return;
    }

    setMessage(
      isRegister
        ? "Your details are valid, but account creation is not connected yet. No account was created."
        : "Your details are valid, but login is not connected yet. You are not signed in.",
    );
  }

  function clearFieldError(field: FieldName) {
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setMessage("");
  }

  const passwordType = show ? "text" : "password";

  return (
    <main className={styles.screen}>
      <div className={styles.card}>
        <div className={styles.head}>
          <span className={styles.logo}>ılıılı</span>
          <span className={styles.badge}>● FLUENCY INTELLIGENCE ENGINE</span>
          <h1 className={styles.title}>SpeakEasy Admin Console</h1>
          <p className={styles.sub}>
            {isRegister
              ? "Create your administrator account for the coaching analytics & management portal"
              : "Enter your administrator credentials to access the coaching analytics & management portal"}
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit}>
          {isRegister && (
            <label className={styles.field}>
              Full Name
              <input
                className={styles.input}
                name="name"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                onChange={() => clearFieldError("name")}
              />
              {errors.name && <span id="name-error" className={styles.error} role="alert">{errors.name}</span>}
            </label>
          )}
          <label className={styles.field}>
            Work Email
            <input
              className={styles.input}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="admin@speakeasy.ai"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              onChange={() => clearFieldError("email")}
            />
            {errors.email && <span id="email-error" className={styles.error} role="alert">{errors.email}</span>}
          </label>
          <label className={styles.field}>
            Password
            <input
              className={styles.input}
              name="password"
              type={passwordType}
              minLength={isRegister ? 8 : undefined}
              autoComplete={isRegister ? "new-password" : "current-password"}
              required
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              onChange={() => clearFieldError("password")}
            />
            {errors.password && <span id="password-error" className={styles.error} role="alert">{errors.password}</span>}
          </label>
          {isRegister && (
            <label className={styles.field}>
              Confirm Password
              <input
                className={styles.input}
                name="confirm"
                type={passwordType}
                autoComplete="new-password"
                required
                aria-invalid={Boolean(errors.confirm)}
                aria-describedby={errors.confirm ? "confirm-error" : undefined}
                onChange={() => clearFieldError("confirm")}
              />
              {errors.confirm && <span id="confirm-error" className={styles.error} role="alert">{errors.confirm}</span>}
            </label>
          )}

          <div className={styles.row}>
            <label>
              <input type="checkbox" checked={show} onChange={() => setShow(!show)} /> Show password
            </label>
            {!isRegister && (
              <button className={`${styles.link} ${styles.disabledLink}`} type="button" disabled>
                Forgot password?
              </button>
            )}
          </div>
          {!isRegister && (
            <div className={styles.row}>
              <label>
                <input type="checkbox" name="remember" disabled /> Keep active for 12 hours (unavailable yet)
              </label>
            </div>
          )}

          <button className={styles.primary} type="submit">
            {isRegister ? "Create account" : "Sign in to Dashboard →"}
          </button>
          <p className={styles.message} role="status" aria-live="polite">{message}</p>
        </form>

        <p className={styles.or}>OR IDENTITY PROVIDER</p>
        <div className={styles.sso}>
          <button type="button" disabled>Okta SSO</button>
          <button type="button" disabled>Azure AD</button>
        </div>

        <p className={styles.foot}>
          {isRegister ? "Already have an account? " : "New here? "}
          <Link className={styles.link} href={isRegister ? "/login" : "/register"}>
            {isRegister ? "Sign in" : "Create an account"}
          </Link>
        </p>
      </div>
    </main>
  );
}