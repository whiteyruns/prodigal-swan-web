"use client";

import { useState } from "react";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/mwvajvpg";

type Status = "idle" | "submitting" | "success" | "error";

export function BookingForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        const json = await res.json().catch(() => null);
        const msg =
          json?.errors?.[0]?.message ?? "Submission failed. Try again?";
        setErrorMessage(msg);
        setStatus("error");
      }
    } catch {
      setErrorMessage("Network hiccup. Try again?");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="border-2 border-weld bg-surface p-6">
        <div className="font-mono text-[12px] uppercase tracking-[0.12em] text-muted">
          Work order received
        </div>
        <p className="mt-3 font-display text-[32px] font-extrabold leading-none text-ink">
          Thanks. We&rsquo;ll be in touch within 24 hours.
        </p>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      {/* Formspree honeypot — bots fill this, get filtered server-side */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" />

      <Field label="Your name" name="name" required maxLength={120} disabled={isSubmitting} />
      <Field
        label="Email"
        name="email"
        type="email"
        required
        maxLength={254}
        disabled={isSubmitting}
      />
      <Field
        label="Tell us about your event"
        name="message"
        as="textarea"
        rows={5}
        required
        maxLength={5000}
        placeholder="Date, city, vibe, fire restrictions, anything weirder than the list…"
        disabled={isSubmitting}
      />

      {status === "error" && (
        <p
          role="alert"
          className="border-2 border-weld bg-plate px-4 py-3 font-mono text-[12px] uppercase tracking-[0.12em] text-ink"
        >
          {errorMessage}
        </p>
      )}

      <button type="submit" disabled={isSubmitting} className="btn btn-primary">
        {isSubmitting ? "Sending…" : "Send inquiry"}
        {!isSubmitting && (
          <span aria-hidden className="font-mono font-medium">
            →
          </span>
        )}
      </button>
    </form>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
  as?: "input" | "textarea";
};

function Field({
  label,
  name,
  type = "text",
  required,
  disabled,
  placeholder,
  rows,
  maxLength,
  as = "input",
}: FieldProps) {
  const baseClass =
    "block w-full border-2 border-weld bg-surface px-4 py-3 text-[17px] leading-[27px] text-ink outline-none placeholder:text-muted focus-visible:outline-3 focus-visible:outline-blueprint focus-visible:outline-offset-2 disabled:bg-plate disabled:text-muted";

  return (
    <label className="block">
      <span className="mb-2 block font-condensed text-[14px] font-semibold uppercase leading-[17px] tracking-[0.1em] text-ink">
        {label}
        {required && <span className="text-muted"> (required)</span>}
      </span>
      {as === "textarea" ? (
        <textarea
          name={name}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          rows={rows ?? 4}
          maxLength={maxLength}
          className={baseClass}
        />
      ) : (
        <input
          name={name}
          type={type}
          required={required}
          disabled={disabled}
          placeholder={placeholder}
          maxLength={maxLength}
          className={baseClass}
        />
      )}
    </label>
  );
}
