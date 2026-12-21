import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { contactSchema } from "@/lib/validation/contact-schema";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) ?? []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSubmissionTimestamp(date: Date): string {
  const istFormatted = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "medium",
    timeZone: "Asia/Kolkata",
  }).format(date);
  return `${istFormatted} IST (${date.toISOString()})`;
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const clientIp = forwardedFor.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { ok: false, error: "Too many enquiries sent recently. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message ?? "Please check all required fields.";
    return NextResponse.json({ ok: false, error: firstIssue }, { status: 400 });
  }

  const { name, phone, email, topic, location, message } = parsed.data;

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || "465");
  const secure = process.env.SMTP_SECURE !== "false";
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const from = process.env.SMTP_FROM || user;
  const to = process.env.SMTP_TO || "satheesh@skiconstruction.in";

  if (!host || !user || !pass || pass === "YOUR_NEW_ZOHO_APP_PASSWORD" || !from) {
    return NextResponse.json(
      {
        ok: false,
        error: "Email service is not configured yet. Please contact us via WhatsApp or phone while SMTP is being set up.",
      },
      { status: 503 },
    );
  }

  const submittedAt = formatSubmissionTimestamp(new Date());

  const textBody = [
    "New Contact Enquiry – SKI Construction",
    "----------------------------------------",
    `Customer Name: ${name}`,
    `Customer Email: ${email || "Not provided"}`,
    `Phone Number: ${phone}`,
    `Subject: ${topic}`,
    ...(location ? [`Location: ${location}`] : []),
    `Submission Date & Time: ${submittedAt}`,
    "",
    "Message:",
    message,
  ].join("\n");

  const htmlBody = `
    <div style="font-family: Arial, sans-serif; color: #11231a; line-height: 1.6; max-width: 600px;">
      <h2 style="color: #143d2b; margin-bottom: 16px;">New Contact Enquiry – SKI Construction</h2>
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: bold; width: 180px;">Customer Name</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(name)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: bold;">Customer Email</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(email || "Not provided")}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: bold;">Phone Number</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(phone)}</td>
        </tr>
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: bold;">Subject</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(topic)}</td>
        </tr>
        ${
          location
            ? `<tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: bold;">Location</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(location)}</td>
        </tr>`
            : ""
        }
        <tr>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb; font-weight: bold;">Submission Date &amp; Time</td>
          <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(submittedAt)}</td>
        </tr>
      </table>
      <div style="padding: 12px 16px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;">
        <strong>Message:</strong>
        <p style="margin: 8px 0 0; white-space: pre-wrap;">${escapeHtml(message)}</p>
      </div>
    </div>
  `;

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"SKI Construction Website" <${from}>`,
      to,
      replyTo: email || undefined,
      subject: "New Contact Enquiry – SKI Construction",
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({
      ok: true,
      message: "Thank you! Your enquiry has been sent successfully. Our team will contact you shortly.",
    });
  } catch (err) {
    console.error("Contact SMTP delivery error:", err instanceof Error ? err.message : "Unknown error");
    return NextResponse.json(
      { ok: false, error: "Unable to send your enquiry right now. Please try again or contact us via WhatsApp." },
      { status: 500 },
    );
  }
}
