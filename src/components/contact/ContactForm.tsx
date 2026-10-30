"use client";

import { Loader2, Send } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";

import { contactFormConfig } from "@data/contact";
import { siteConfig } from "@data/site";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

type Status = "idle" | "submitting" | "success" | "error";

const inputClasses =
  "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-fg placeholder:text-faint transition-colors focus:border-violet-400/50 focus:bg-white/[0.06] focus:outline-none";

const labelClasses = "mb-2 block text-xs font-medium uppercase tracking-[0.14em] text-muted";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const startedAtRef = useRef<number>(0);
  const [formValues, setFormValues] = useState({
    name: "",
    email: "",
    subject: contactFormConfig.subjects[0],
    budget: contactFormConfig.budgets[1],
    timeline: contactFormConfig.timelines[1],
    message: "",
    consent: false,
    website: "",
  });

  const update = (key: keyof typeof formValues, value: string | boolean | number) => {
    // Stamp the first interaction so the API can reject instant bot submissions.
    if (!startedAtRef.current) startedAtRef.current = Date.now();
    setFormValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const mailtoHref = `mailto:${siteConfig.email}?subject=${encodeURIComponent(
    formValues.subject,
  )}&body=${encodeURIComponent(
    `Hi ${siteConfig.shortName},\n\n${formValues.message}\n\n— ${formValues.name} (${formValues.email})`,
  )}`;

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formValues,
          startedAt: startedAtRef.current || undefined,
        }),
      });

      const payload = (await response.json()) as {
        ok: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (response.ok && payload.ok) {
        setStatus("success");
        setMessage(payload.message ?? "Thanks — your message is on its way.");
        setFormValues((current) => ({
          ...current,
          message: "",
          website: "",
        }));
        return;
      }

      if (payload.errors) setErrors(payload.errors);

      if (response.status === 503) {
        setStatus("error");
        setMessage("Direct delivery is not configured yet — use the email link below.");
        return;
      }

      setStatus("error");
      setMessage(payload.message ?? "Something went wrong. Please try again or email me directly.");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again or email me directly.");
    }
  };

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={formValues.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={cn(inputClasses, errors.name && "border-pink-400/60")}
            placeholder="Your name"
          />
          {errors.name ? (
            <p id="name-error" className="mt-2 text-xs text-pink-300">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formValues.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={cn(inputClasses, errors.email && "border-pink-400/60")}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 text-xs text-pink-300">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label htmlFor="subject" className={labelClasses}>
            Subject
          </label>
          <select
            id="subject"
            name="subject"
            value={formValues.subject}
            onChange={(event) => update("subject", event.target.value)}
            className={cn(inputClasses, "appearance-none")}
          >
            {contactFormConfig.subjects.map((subject) => (
              <option key={subject} value={subject} className="bg-ink-900">
                {subject}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budget" className={labelClasses}>
            Budget
          </label>
          <select
            id="budget"
            name="budget"
            value={formValues.budget}
            onChange={(event) => update("budget", event.target.value)}
            className={cn(inputClasses, "appearance-none")}
          >
            {contactFormConfig.budgets.map((budget) => (
              <option key={budget} value={budget} className="bg-ink-900">
                {budget}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className={labelClasses}>
            Timeline
          </label>
          <select
            id="timeline"
            name="timeline"
            value={formValues.timeline}
            onChange={(event) => update("timeline", event.target.value)}
            className={cn(inputClasses, "appearance-none")}
          >
            {contactFormConfig.timelines.map((timeline) => (
              <option key={timeline} value={timeline} className="bg-ink-900">
                {timeline}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className={labelClasses}>
          Project details
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formValues.message}
          onChange={(event) => update("message", event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={cn(inputClasses, "resize-none", errors.message && "border-pink-400/60")}
          placeholder="What are you building, and what does success look like?"
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-xs text-pink-300">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot — hidden from humans, catches naive bots */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formValues.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          checked={formValues.consent}
          onChange={(event) => update("consent", event.target.checked)}
          className="mt-0.5 h-5 w-5 shrink-0 rounded-md border-white/20 bg-white/[0.04] accent-violet-500"
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-muted">
          {contactFormConfig.consent}
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-aurora px-7 text-sm font-semibold text-ink-950 shadow-glow transition-all duration-300 hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-60"
        >
          {status === "submitting" ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          )}
          {status === "submitting" ? "Sending…" : "Send message"}
        </button>

        <a
          href={mailtoHref}
          className="text-sm text-muted underline-offset-4 transition-colors hover:text-cyan-300 hover:underline"
        >
          or email me directly
        </a>
      </div>

      <div aria-live="polite" role="status" className="min-h-5">
        {message ? (
          <p
            className={cn(
              "rounded-2xl border px-4 py-3 text-sm",
              status === "success"
                ? "border-emerald-400/30 bg-emerald-400/[0.08] text-emerald-300"
                : "border-pink-400/30 bg-pink-400/[0.08] text-pink-300",
            )}
          >
            {message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
