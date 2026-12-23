import { z } from "zod";
import { contactPage } from "@/content/pages";

const { errors } = contactPage.form;

export const interests = contactPage.form.interests;

/** Shape and limits of an enquiry. Shared by the server action; messages come from content. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, errors.name).max(120, errors.name),
  email: z.email(errors.email).max(200, errors.email),
  phone: z
    .string()
    .trim()
    .max(30, errors.phone)
    .regex(/^[0-9+()\-\s.]*$/, errors.phone)
    .refine((value) => value === "" || value.replace(/\D/g, "").length >= 7, errors.phone),
  company: z.string().trim().max(160),
  interest: z.enum(interests as unknown as [string, ...string[]], errors.interest),
  message: z.string().trim().min(20, errors.message).max(4000, errors.messageTooLong),
  consent: z.literal("on", errors.consent),
});

export type Enquiry = z.infer<typeof enquirySchema>;
export type EnquiryField = keyof Enquiry;

export type FormState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "invalid";
      fieldErrors: Partial<Record<EnquiryField, string>>;
      values: Record<string, string>;
    }
  | {
      status: "rate-limited" | "spam" | "not-configured" | "send-failed";
      values: Record<string, string>;
    };
