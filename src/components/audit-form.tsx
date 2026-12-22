"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AuditPreview } from "@/components/audit-preview";
import {
  HONEYPOT_FIELD,
  NOTE_MAX_LENGTH,
  normalizeWebsite,
  validateAuditRequest,
  type AuditField,
  type AuditFieldErrors,
  type AuditResponse,
} from "@/lib/audit-request";

type Values = Record<AuditField, string>;

const EMPTY: Values = { email: "", website: "", note: "" };
const FIELD_ORDER: AuditField[] = ["email", "website", "note"];
const REQUEST_TIMEOUT_MS = 20_000;
const SEND_ERROR =
  "We couldn't send your request. Your details are still here, so please try again in a moment.";

const inputClass =
  "block w-full rounded-none border border-ink/45 bg-sheet px-3.5 py-3 text-base text-ink placeholder:text-muted transition-colors hover:border-ink aria-invalid:border-error";

function validate(values: Values): AuditFieldErrors {
  const result = validateAuditRequest(values);
  return result.ok ? {} : result.errors;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-error">
      {message}
    </p>
  );
}

export function AuditForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<AuditFieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<{
    email: string;
    domain: string;
  } | null>(null);
  // Set on blur, so screen readers hear the domain once and not per keystroke.
  const [announced, setAnnounced] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLHeadingElement>(null);

  const domain = normalizeWebsite(values.website)?.domain;

  useEffect(() => {
    if (confirmed) confirmationRef.current?.focus();
  }, [confirmed]);

  function update(field: AuditField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    // Clear an error as soon as it is fixed, but never raise one mid-typing.
    if (errors[field] && !validate(next)[field]) {
      setErrors({ ...errors, [field]: undefined });
    }
  }

  function checkOnBlur(field: AuditField) {
    if (!values[field].trim()) return;
    setErrors({ ...errors, [field]: validate(values)[field] });
  }

  function showErrors(next: AuditFieldErrors) {
    setErrors(next);
    const first = FIELD_ORDER.find((field) => next[field]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setFormError("");

    const found = validate(values);
    showErrors(found);
    if (Object.keys(found).length > 0) return;

    const honeypot = new FormData(event.currentTarget).get(HONEYPOT_FIELD);
    setSubmitting(true);
    try {
      const response = await fetch("/api/audit-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [HONEYPOT_FIELD]: honeypot }),
        signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
      });
      const result = (await response.json()) as AuditResponse;
      if (result.ok) {
        setConfirmed({ email: result.email, domain: result.domain });
        setValues(EMPTY);
      } else if (result.fields) {
        showErrors(result.fields);
      } else {
        setFormError(result.error);
      }
    } catch {
      setFormError(SEND_ERROR);
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    return (
      <div className="bg-sheet p-6 text-ink md:p-10">
        <h3
          ref={confirmationRef}
          tabIndex={-1}
          className="text-3xl leading-tight font-medium tracking-[-0.02em] outline-none"
        >
          Request received
        </h3>
        <p className="mt-3 text-muted">
          We have what we need to start your audit.
        </p>
        <dl className="mt-8 border-t border-ink">
          <div className="border-b border-line py-4">
            <dt className="text-sm text-muted">Website to audit</dt>
            <dd className="mt-1 text-lg font-medium break-all">
              {confirmed.domain}
            </dd>
          </div>
          <div className="border-b border-line py-4">
            <dt className="text-sm text-muted">Findings go to</dt>
            <dd className="mt-1 text-lg font-medium break-all">
              {confirmed.email}
            </dd>
          </div>
        </dl>
        <div className="mt-6">
          <AuditPreview domain={confirmed.domain} />
        </div>
        <button
          type="button"
          onClick={() => setConfirmed(null)}
          className="mt-8 cursor-pointer text-[0.9375rem] font-medium underline decoration-line decoration-2 underline-offset-4 hover:decoration-cite"
        >
          Request another audit
        </button>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      // Keeps an email address out of the URL if submitted before hydration.
      method="post"
      noValidate
      onSubmit={handleSubmit}
      aria-label="Free AEO audit request"
      className="relative bg-sheet p-6 text-ink max-[22rem]:p-4 md:p-10"
    >
      <div>
        <label htmlFor="audit-email" className="mb-2 block font-medium">
          Work email
        </label>
        <input
          id="audit-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="name@company.com"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          onBlur={() => checkOnBlur("email")}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "audit-email-error" : undefined}
          className={inputClass}
        />
        <FieldError id="audit-email-error" message={errors.email} />
      </div>

      <div className="mt-6">
        <label htmlFor="audit-website" className="mb-2 block font-medium">
          Website
        </label>
        <input
          id="audit-website"
          name="website"
          type="text"
          inputMode="url"
          autoComplete="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          placeholder="company.com"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
          onBlur={() => {
            checkOnBlur("website");
            setAnnounced(domain ? `Audit preview updated for ${domain}` : "");
          }}
          aria-invalid={Boolean(errors.website)}
          aria-describedby={errors.website ? "audit-website-error" : undefined}
          className={inputClass}
        />
        <FieldError id="audit-website-error" message={errors.website} />
        <div className="mt-3">
          <AuditPreview domain={domain} />
        </div>
        <p role="status" className="sr-only">
          {announced}
        </p>
      </div>

      <div className="mt-6">
        <label htmlFor="audit-note" className="mb-2 block font-medium">
          Anything to look at first?{" "}
          <span className="font-normal text-muted">(optional)</span>
        </label>
        <textarea
          id="audit-note"
          name="note"
          rows={2}
          maxLength={NOTE_MAX_LENGTH}
          placeholder="A competitor, a product, a question your buyers ask"
          value={values.note}
          onChange={(event) => update("note", event.target.value)}
          aria-invalid={Boolean(errors.note)}
          aria-describedby={errors.note ? "audit-note-error" : undefined}
          className={`${inputClass} resize-y`}
        />
        <FieldError id="audit-note-error" message={errors.note} />
      </div>

      <div
        aria-hidden="true"
        className="absolute top-0 left-0 size-px overflow-hidden opacity-0"
      >
        <label htmlFor="audit-referral">Leave this field empty</label>
        <input
          id="audit-referral"
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div role="alert">
        {formError && (
          <p className="mt-6 border-l-2 border-error pl-4 text-[0.9375rem] text-error">
            {formError}
          </p>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={submitting}
        className="mt-8 w-full cursor-pointer bg-cite px-6 py-4 text-base font-medium text-sheet transition-colors hover:bg-ink aria-disabled:cursor-wait aria-disabled:bg-muted"
      >
        {submitting ? "Sending request…" : "Request my free audit"}
      </button>
      <p role="status" className="sr-only">
        {submitting ? "Sending your request" : ""}
      </p>
    </form>
  );
}
