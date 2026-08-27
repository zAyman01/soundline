import { z } from "zod";

/**
 * Shared between the client form and the route handler, so the browser and the
 * server can never disagree about what a valid request looks like.
 */

const FREE_MAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "yahoo.co.uk",
  "hotmail.com",
  "outlook.com",
  "live.com",
  "msn.com",
  "icloud.com",
  "me.com",
  "aol.com",
  "proton.me",
  "protonmail.com",
  "gmx.com",
  "mail.com",
  "yandex.com",
  "zoho.com",
]);

export const COMPANY_SIZES = ["1-20", "21-100", "101-500", "501-2,000", "2,000+"] as const;

export const GOALS = [
  "Score inbound accounts",
  "Cut manual research",
  "Route leads faster",
  "Fix attribution",
  "Replace our MQL model",
  "Something else",
] as const;

export const stepOneSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name.")
    .max(80, "That name is longer than we can store."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your work email.")
    .email("That does not look like an email address.")
    .refine(
      (value) => !FREE_MAIL_DOMAINS.has(value.split("@")[1]?.toLowerCase() ?? ""),
      "Use your work email so we can look up your company before the call.",
    ),
  company: z
    .string()
    .trim()
    .min(2, "Enter your company name.")
    .max(90, "That company name is longer than we can store."),
});

export const stepTwoSchema = z.object({
  companySize: z.enum(COMPANY_SIZES, {
    errorMap: () => ({ message: "Pick the range closest to your headcount." }),
  }),
  goals: z
    .array(z.enum(GOALS))
    .min(1, "Pick at least one so we can tailor the call.")
    .max(GOALS.length),
  context: z
    .string()
    .trim()
    .max(600, "Keep it under 600 characters - we will cover the rest live.")
    .optional()
    .or(z.literal("")),
});

export const demoRequestSchema = stepOneSchema.merge(stepTwoSchema).extend({
  /** Honeypot. Real people never see this field, so it must stay empty. */
  vessel: z.string().max(0).optional().or(z.literal("")),
});

export type StepOneValues = z.infer<typeof stepOneSchema>;
export type StepTwoValues = z.infer<typeof stepTwoSchema>;
export type DemoRequest = z.infer<typeof demoRequestSchema>;

export type DemoFormValues = StepOneValues & StepTwoValues & { vessel: string };

export const emptyDemoForm: DemoFormValues = {
  name: "",
  email: "",
  company: "",
  companySize: "21-100",
  goals: [],
  context: "",
  vessel: "",
};

/** Flattens a ZodError into a field -> first message map. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !(key in out)) out[key] = issue.message;
  }
  return out;
}

/** Deterministic-looking reference, e.g. SL-4C81-K2. Cosmetic only. */
export function soundingReference(): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const pick = (n: number) =>
    Array.from(
      { length: n },
      () => alphabet[Math.floor(Math.random() * alphabet.length)] ?? "X",
    ).join("");
  return `SL-${pick(4)}-${pick(2)}`;
}
