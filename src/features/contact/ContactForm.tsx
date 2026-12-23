"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef } from "react";
import { buttonClass } from "@/components/ui/Button";
import { submitEnquiry } from "./actions";
import type { EnquiryField, FormState } from "./schema";

type Copy = {
  requiredNote: string;
  fields: {
    name: { label: string };
    email: { label: string };
    phone: { label: string; hint: string };
    company: { label: string; hint: string };
    interest: { label: string };
    message: { label: string; hint: string };
    consent: { before: string; link: string; after: string };
    honeypot: string;
  };
  interests: readonly string[];
  submit: string;
  submitting: string;
  success: { title: string; text: string };
  errors: {
    summary: string;
    rateLimited: string;
    spam: string;
    notConfigured: { title: string; text: string };
    sendFailed: { title: string; text: string };
  };
};

type Props = {
  copy: Copy;
  contact: { phoneDisplay: string; phoneHref: string; email: string };
};

const input =
  "mt-1.5 block min-h-12 w-full rounded-xs border border-line-strong bg-surface-raised px-3.5 py-3 text-base text-ink aria-[invalid=true]:border-2 aria-[invalid=true]:border-danger";

const initial: FormState = { status: "idle" };

export function ContactForm({ copy, contact }: Props) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const result = useRef<HTMLDivElement>(null);
  const elapsed = useRef<HTMLInputElement>(null);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);
  // Move focus to the outcome so keyboard and screen-reader users are told what happened.
  useEffect(() => {
    if (state.status !== "idle") result.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={result}
        tabIndex={-1}
        role="status"
        className="border-ink bg-surface-raised border-2 p-6 outline-none sm:p-8"
      >
        <p className="label flex items-center gap-2">
          <span aria-hidden="true" className="bg-status h-2.5 w-2.5 rounded-full" />
          {copy.success.title}
        </p>
        <p className="text-lede mt-3">{copy.success.text}</p>
      </div>
    );
  }

  const values = "values" in state ? state.values : {};
  const fieldErrors: Partial<Record<EnquiryField, string>> =
    state.status === "invalid" ? state.fieldErrors : {};
  const failure =
    state.status === "not-configured"
      ? copy.errors.notConfigured
      : state.status === "send-failed"
        ? copy.errors.sendFailed
        : null;
  const notice =
    state.status === "invalid"
      ? copy.errors.summary
      : state.status === "rate-limited"
        ? copy.errors.rateLimited
        : state.status === "spam"
          ? copy.errors.spam
          : null;

  const describe = (field: EnquiryField, hint?: boolean) =>
    [fieldErrors[field] ? `${field}-error` : null, hint ? `${field}-hint` : null]
      .filter(Boolean)
      .join(" ") || undefined;
  const error = (field: EnquiryField) =>
    fieldErrors[field] ? (
      <p id={`${field}-error`} className="text-danger mt-1.5 text-sm font-semibold">
        {fieldErrors[field]}
      </p>
    ) : null;

  return (
    <form
      action={action}
      noValidate
      onSubmit={() => {
        if (elapsed.current) elapsed.current.value = String(Date.now() - startedAt.current);
      }}
      className="flex flex-col gap-5"
    >
      <div ref={result} tabIndex={-1} role="alert" className="outline-none empty:hidden">
        {failure ? (
          <div className="border-danger bg-surface-raised border-2 p-5">
            <p className="text-danger font-semibold">{failure.title}</p>
            <p className="mt-2">{failure.text}</p>
            <p className="mt-3 flex flex-col gap-1 font-semibold">
              <a href={contact.phoneHref} className="figure link">
                {contact.phoneDisplay}
              </a>
              <a href={`mailto:${contact.email}`} className="link break-all">
                {contact.email}
              </a>
            </p>
          </div>
        ) : notice ? (
          <p className="border-danger bg-surface-raised text-danger border-2 p-4 font-semibold">
            {notice}
          </p>
        ) : null}
      </div>

      <p className="text-ink-muted text-sm">{copy.requiredNote}</p>

      {/* Honeypot: hidden from people, attractive to bots. */}
      <div aria-hidden="true" className="absolute -left-[200vw] h-px w-px overflow-hidden">
        <label>
          {copy.fields.honeypot}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
        </label>
      </div>
      <input ref={elapsed} type="hidden" name="elapsed" defaultValue="" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="font-semibold">
            {copy.fields.name.label} <span aria-hidden="true">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            defaultValue={values.name}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={describe("name")}
            className={input}
          />
          {error("name")}
        </div>
        <div>
          <label htmlFor="email" className="font-semibold">
            {copy.fields.email.label} <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={values.email}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={describe("email")}
            className={input}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor="phone" className="font-semibold">
            {copy.fields.phone.label}{" "}
            <span id="phone-hint" className="text-ink-muted font-normal">
              ({copy.fields.phone.hint})
            </span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            defaultValue={values.phone}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={describe("phone")}
            className={input}
          />
          {error("phone")}
        </div>
        <div>
          <label htmlFor="company" className="font-semibold">
            {copy.fields.company.label}{" "}
            <span className="text-ink-muted font-normal">({copy.fields.company.hint})</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            defaultValue={values.company}
            className={input}
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="font-semibold">
          {copy.fields.interest.label}
        </label>
        <select
          id="interest"
          name="interest"
          defaultValue={values.interest || copy.interests[0]}
          aria-invalid={Boolean(fieldErrors.interest)}
          aria-describedby={describe("interest")}
          className={input}
        >
          {copy.interests.map((interest) => (
            <option key={interest}>{interest}</option>
          ))}
        </select>
        {error("interest")}
      </div>

      <div>
        <label htmlFor="message" className="font-semibold">
          {copy.fields.message.label} <span aria-hidden="true">*</span>
        </label>
        <p id="message-hint" className="text-ink-muted mt-1 text-sm">
          {copy.fields.message.hint}
        </p>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          defaultValue={values.message}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={describe("message", true)}
          className={input}
        />
        {error("message")}
      </div>

      <div>
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            name="consent"
            required
            aria-invalid={Boolean(fieldErrors.consent)}
            aria-describedby={describe("consent")}
            className="mt-1 h-5 w-5 shrink-0 accent-(--ink)"
          />
          <span>
            {copy.fields.consent.before}
            <Link href="/privacy" className="link">
              {copy.fields.consent.link}
            </Link>
            {copy.fields.consent.after} <span aria-hidden="true">*</span>
          </span>
        </label>
        {error("consent")}
      </div>

      <button
        type="submit"
        disabled={pending}
        className={buttonClass("primary", "self-start disabled:opacity-70")}
      >
        {pending ? copy.submitting : copy.submit}
      </button>
    </form>
  );
}
