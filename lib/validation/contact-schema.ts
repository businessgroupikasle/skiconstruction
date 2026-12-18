import { z } from "zod";
import { services } from "@/data/services";

export const enquiryTopics = [...services.map((service) => service.name), "General enquiry"] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number];

const indianMobilePattern = /^(\+?91)?[6-9]\d{9}$/;
// Supports English & Tamil letters (including Tamil vowel marks/pulli), spaces, initials (.), hyphens (-), and apostrophes (' / ’).
const validNamePattern = /^[\p{L}\p{M}\s.'’-]+$/u;
const containsLetterPattern = /\p{L}/u;
const htmlTagPattern = /<[^>]*>/;

/** Normalizes a valid Indian mobile number to "+91 XXXXX XXXXX". */
export function normalizeIndianPhone(value: string): string {
  const digitsOnly = value.replace(/[\s()-]/g, "").replace(/^\+?91/, "");
  if (/^[6-9]\d{9}$/.test(digitsOnly)) {
    return `+91 ${digitsOnly.slice(0, 5)} ${digitsOnly.slice(5)}`;
  }
  return value.trim();
}

/** Strips angle brackets so user text cannot be interpreted as HTML. */
export function sanitizePlainText(value: string): string {
  return value.replace(/[<>]/g, "").trim();
}

export const contactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name (at least 2 characters).")
      .max(80, "Please keep your name under 80 characters.")
      .regex(
        validNamePattern,
        "Name may contain letters (English or Tamil), spaces, periods, hyphens, and apostrophes only.",
      )
      .refine((value) => containsLetterPattern.test(value), {
        message: "Name must include letters and cannot be numbers or punctuation only.",
      }),
    phone: z
      .string()
      .trim()
      .refine((value) => indianMobilePattern.test(value.replace(/[\s()-]/g, "")), {
        message: "Enter a valid 10-digit mobile number (e.g., +91 98765 43210).",
      })
      .transform(normalizeIndianPhone),
    email: z
      .string()
      .trim()
      .max(120, "Please keep your email under 120 characters.")
      .refine((value) => value === "" || z.email().safeParse(value).success, {
        message: "Enter a valid email address, or leave this blank when using WhatsApp.",
      }),
    topic: z.enum(enquiryTopics, { message: "Choose the service you are interested in." }),
    location: z.string().trim().max(120, "Please keep the location under 120 characters."),
    message: z
      .string()
      .trim()
      .min(10, "Please describe your requirement in at least 10 characters.")
      .max(1000, "Please keep your message under 1000 characters.")
      .refine((value) => !htmlTagPattern.test(value), {
        message: "HTML tags are not allowed in the message.",
      }),
    channel: z.enum(["whatsapp", "email"]),
  })
  .superRefine((data, ctx) => {
    if (data.channel === "email" && data.email.trim() === "") {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "Email address is required when Email delivery is selected.",
      });
    }
  });

export type ContactFormValues = z.infer<typeof contactSchema>;

export const contactFormDefaults: ContactFormValues = {
  name: "",
  phone: "",
  email: "",
  topic: "General enquiry",
  location: "",
  message: "",
  channel: "whatsapp",
};

/** Human-readable enquiry text used by both the WhatsApp and email handoffs. */
export function buildEnquiryText(values: ContactFormValues): string {
  const safeName = sanitizePlainText(values.name);
  const safePhone = normalizeIndianPhone(values.phone);
  const safeEmail = sanitizePlainText(values.email);
  const safeLocation = sanitizePlainText(values.location);
  const safeMessage = sanitizePlainText(values.message);

  const lines = [
    "New enquiry from the SKI Construction website",
    "",
    `Name: ${safeName}`,
    `Phone: ${safePhone}`,
    `Email: ${safeEmail || "not provided"}`,
    `Service: ${values.topic}`,
    `Location: ${safeLocation || "not provided"}`,
    "",
    "Requirement:",
    safeMessage,
  ];
  return lines.join("\n");
}
