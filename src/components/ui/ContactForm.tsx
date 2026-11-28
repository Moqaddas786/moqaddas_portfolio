"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { validateContactForm, type ContactPayload } from "@/lib/validation";

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; message: string }
  | { status: "unconfigured"; message: string; docsHint: string }
  | { status: "error"; message: string };

export function ContactForm() {
  const [values, setValues] = useState<ContactPayload>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactPayload, string>>
  >({});

  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  function updateField(field: keyof ContactPayload, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validation = validateContactForm(values);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      setSubmission({
        status: "error",
        message: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});
    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...validation.sanitized,
          website: values.website ?? "",
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        docsHint?: string;
        errors?: Partial<Record<keyof ContactPayload, string>>;
      };

      if (response.status === 503 && data.configured === false) {
        setSubmission({
          status: "unconfigured",
          message:
            data.message ??
            "Email delivery is not configured yet in this environment.",
          docsHint:
            data.docsHint ??
            "Set RESEND_API_KEY and CONTACT_TO_EMAIL (or CONTACT_WEBHOOK_URL) in Vercel Environment Variables.",
        });
        return;
      }

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setFieldErrors(data.errors);
        }
        setSubmission({
          status: "error",
          message:
            data.message ??
            "Unable to deliver your message right now. Please try again later.",
        });
        return;
      }

      setSubmission({
        status: "success",
        message:
          data.message ??
          "Your message has been sent successfully. Thank you for reaching out!",
      });
      setValues({ name: "", email: "", subject: "", message: "", website: "" });
    } catch {
      setSubmission({
        status: "error",
        message:
          "Network error while sending your message. Please verify your connection and retry.",
      });
    }
  }

  const inputBase =
    "w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-violet-500 focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-panel space-y-5 rounded-2xl p-6 sm:p-8"
      aria-label="Contact Moqaddas Akmal"
    >
      {/* Hidden honeypot field to trap automated spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website ?? ""}
          onChange={(e) => updateField("website", e.target.value)}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "error-name" : undefined}
            className={inputBase}
          />
          {fieldErrors.name ? (
            <p id="error-name" className="mt-1.5 text-xs text-rose-500">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            placeholder="you@domain.com"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "error-email" : undefined}
            className={inputBase}
          />
          {fieldErrors.email ? (
            <p id="error-email" className="mt-1.5 text-xs text-rose-500">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={values.subject}
          onChange={(e) => updateField("subject", e.target.value)}
          placeholder="Role inquiry, collaboration, or project discussion"
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? "error-subject" : undefined}
          className={inputBase}
        />
        {fieldErrors.subject ? (
          <p id="error-subject" className="mt-1.5 text-xs text-rose-500">
            {fieldErrors.subject}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[var(--text-secondary)]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => updateField("message", e.target.value)}
          placeholder="Tell me about the role, team, or problem..."
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "error-message" : undefined}
          className={inputBase}
        />
        {fieldErrors.message ? (
          <p id="error-message" className="mt-1.5 text-xs text-rose-500">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {submission.status === "success" ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submission.message}</span>
        </div>
      ) : null}

      {submission.status === "unconfigured" ? (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-amber-800 dark:text-amber-200"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            <p className="font-medium">{submission.message}</p>
            <p className="text-xs opacity-90">{submission.docsHint}</p>
          </div>
        </div>
      ) : null}

      {submission.status === "error" ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submission.message}</span>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-xs text-[var(--text-muted)]">
          Inputs are validated and sanitized server-side. No credentials are exposed in client code.
        </p>
        <Button
          type="submit"
          disabled={submission.status === "submitting"}
          size="md"
        >
          {submission.status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
