"use server";

import { headers } from "next/headers";
import { site } from "@/content/site";
import { getEmailProvider } from "./email";
import { filledTooFast, honeypotFilled, isRateLimited } from "./guard";
import { enquirySchema, type EnquiryField, type FormState } from "./schema";

const FIELDS = ["name", "email", "phone", "company", "interest", "message"] as const;

/** Validates, screens and emails an enquiry. Never reports success unless the email was accepted. */
export async function submitEnquiry(_previous: FormState, form: FormData): Promise<FormState> {
  const values = Object.fromEntries(FIELDS.map((field) => [field, String(form.get(field) ?? "")]));

  if (honeypotFilled(form)) return { status: "spam", values };

  const parsed = enquirySchema.safeParse({ ...values, consent: form.get("consent") ?? "" });
  if (!parsed.success) {
    const fieldErrors: Partial<Record<EnquiryField, string>> = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as EnquiryField;
      fieldErrors[field] ??= issue.message;
    }
    return { status: "invalid", fieldErrors, values };
  }

  // Checked after validation, so a quick click on an incomplete form shows field errors instead.
  if (filledTooFast(form)) return { status: "spam", values };

  // Only well-formed enquiries count towards the limit, so correcting a field is never penalised.
  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) return { status: "rate-limited", values };

  const provider = getEmailProvider();
  if (!provider) {
    console.error("Contact form: email delivery is not configured (see .env.example).");
    return { status: "not-configured", values };
  }

  const enquiry = parsed.data;
  // Header values must be single-line.
  const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");
  try {
    await provider.send({
      subject: oneLine(`Website enquiry: ${enquiry.interest} (${enquiry.name})`),
      replyTo: enquiry.email,
      text: [
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Phone: ${enquiry.phone || "-"}`,
        `Organisation: ${enquiry.company || "-"}`,
        `Area of interest: ${enquiry.interest}`,
        "",
        enquiry.message,
        "",
        `Sent from the ${site.name} website contact form.`,
      ].join("\n"),
    });
  } catch (error) {
    console.error("Contact form: sending failed.", error);
    return { status: "send-failed", values };
  }
  return { status: "success" };
}
