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

  const safePhoneHref = phone.replace(/[^\d+]/g, "");
  const formattedIst = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  const htmlBody = `
  <!DOCTYPE html>
  <html lang="en">
  <head><meta charset="utf-8" /></head>
  <body style="margin:0;padding:0;background-color:#f4f7f2;font-family:'Segoe UI',Arial,Helvetica,sans-serif;color:#11231a;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f7f2;padding:28px 12px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dfe7dc;box-shadow:0 8px 24px rgba(17,35,26,0.08);">
            <!-- Top Gold Accent Strip -->
            <tr>
              <td style="height:4px;background:linear-gradient(90deg,#367c08 0%,#65b516 55%,#d4972a 100%);font-size:0;line-height:0;">&nbsp;</td>
            </tr>
            <!-- Brand Header -->
            <tr>
              <td style="background-color:#0e2e1f;padding:26px 28px 24px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td>
                      <span style="display:inline-block;background-color:#1c4d35;border:1px solid #357554;color:#a7f3d0;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;padding:5px 12px;border-radius:999px;">
                        SKI Construction · Build With Quality
                      </span>
                      <h1 style="margin:14px 0 4px;font-size:22px;line-height:1.25;font-weight:800;color:#ffffff;">
                        New Website Enquiry
                      </h1>
                      <p style="margin:0;font-size:13px;color:#cbd5e1;">
                        Submitted on ${escapeHtml(formattedIst)} IST
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Service Highlight Banner -->
            <tr>
              <td style="padding:20px 28px 0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f9f0;border:1px solid #d5e6cb;border-radius:12px;">
                  <tr>
                    <td style="padding:14px 18px;">
                      <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#367c08;margin-bottom:4px;">
                        Service Interested In
                      </div>
                      <div style="font-size:17px;font-weight:800;color:#11231a;">
                        ${escapeHtml(topic)}
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Customer Details Card -->
            <tr>
              <td style="padding:18px 28px 0;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e5ece2;border-radius:12px;border-collapse:separate;">
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #eef2ec;width:36%;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#64748b;">
                      Customer Name
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #eef2ec;font-size:14px;font-weight:700;color:#11231a;">
                      ${escapeHtml(name)}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;border-bottom:1px solid #eef2ec;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#64748b;">
                      Phone Number
                    </td>
                    <td style="padding:12px 16px;border-bottom:1px solid #eef2ec;font-size:14px;font-weight:600;color:#11231a;">
                      <a href="tel:${escapeHtml(safePhoneHref)}" style="color:#143d2b;text-decoration:none;font-weight:700;">
                        ${escapeHtml(phone)}
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:12px 16px;${location ? "border-bottom:1px solid #eef2ec;" : ""}font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#64748b;">
                      Customer Email
                    </td>
                    <td style="padding:12px 16px;${location ? "border-bottom:1px solid #eef2ec;" : ""}font-size:14px;color:#11231a;">
                      ${
                        email
                          ? `<a href="mailto:${escapeHtml(email)}" style="color:#367c08;text-decoration:underline;font-weight:600;">${escapeHtml(email)}</a>`
                          : `<span style="color:#94a3b8;">Not provided</span>`
                      }
                    </td>
                  </tr>
                  ${
                    location
                      ? `<tr>
                    <td style="padding:12px 16px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.6px;color:#64748b;">
                      Location
                    </td>
                    <td style="padding:12px 16px;font-size:14px;color:#11231a;">
                      ${escapeHtml(location)}
                    </td>
                  </tr>`
                      : ""
                  }
                </table>
              </td>
            </tr>

            <!-- Message Box -->
            <tr>
              <td style="padding:18px 28px 0;">
                <div style="background-color:#fafcf9;border:1px solid #e5ece2;border-left:4px solid #367c08;border-radius:10px;padding:16px 18px;">
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#64748b;margin-bottom:8px;">
                    Project Requirement / Message
                  </div>
                  <p style="margin:0;font-size:14px;line-height:1.65;color:#1f2937;white-space:pre-wrap;">${escapeHtml(message)}</p>
                </div>
              </td>
            </tr>

            <!-- Quick Action Buttons -->
            <tr>
              <td style="padding:22px 28px 26px;">
                <table role="presentation" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="padding-right:10px;">
                      <a href="tel:${escapeHtml(safePhoneHref)}" style="display:inline-block;background-color:#143d2b;color:#ffffff;font-size:13px;font-weight:700;text-decoration:none;padding:11px 18px;border-radius:10px;">
                        Call ${escapeHtml(name)}
                      </a>
                    </td>
                    ${
                      email
                        ? `<td>
                      <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: ${topic} — SKI Construction`)}" style="display:inline-block;background-color:#ffffff;color:#143d2b;border:1px solid #cbd5e1;font-size:13px;font-weight:700;text-decoration:none;padding:10px 18px;border-radius:10px;">
                        Reply via Email
                      </a>
                    </td>`
                        : ""
                    }
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#f8faf7;border-top:1px solid #e5ece2;padding:16px 28px;">
                <p style="margin:0;font-size:11px;line-height:1.5;color:#64748b;">
                  <strong style="color:#143d2b;">SKI Construction</strong> · Kinathukadavu, Coimbatore, Tamil Nadu<br />
                  Timestamp: ${escapeHtml(submittedAt)}
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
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

    if (email) {
      const ackText = [
        `Dear ${name},`,
        "",
        "Thank you for contacting SKI Construction. We have received your enquiry and our team will reach out to you shortly.",
        "",
        `Service Interested In: ${topic}`,
        `Phone: ${phone}`,
        `Submitted On: ${formattedIst} IST`,
        "",
        "Your Message:",
        message,
        "",
        "Need immediate assistance?",
        "Phone / WhatsApp: +91 8526 224354",
        "Email: satheesh@skiconstruction.in",
        "Office: Near MLA Office, Krishnasamypuram, Kinathukadavu, Coimbatore – 642109, Tamil Nadu",
        "",
        "Warm regards,",
        "SKI Construction",
      ].join("\n");

      const ackHtml = `
      <!DOCTYPE html>
      <html lang="en">
      <head><meta charset="utf-8" /></head>
      <body style="margin:0;padding:0;background-color:#f4f7f2;font-family:'Segoe UI',Arial,Helvetica,sans-serif;color:#11231a;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f7f2;padding:28px 12px;">
          <tr>
            <td align="center">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #dfe7dc;box-shadow:0 8px 24px rgba(17,35,26,0.08);">
                <tr>
                  <td style="height:4px;background:linear-gradient(90deg,#367c08 0%,#65b516 55%,#d4972a 100%);font-size:0;line-height:0;">&nbsp;</td>
                </tr>
                <tr>
                  <td style="background-color:#0e2e1f;padding:26px 28px;">
                    <span style="display:inline-block;background-color:#1c4d35;border:1px solid #357554;color:#a7f3d0;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;padding:5px 12px;border-radius:999px;">
                      SKI Construction · Build With Quality
                    </span>
                    <h1 style="margin:14px 0 4px;font-size:21px;line-height:1.3;font-weight:800;color:#ffffff;">
                      Thank You for Your Enquiry, ${escapeHtml(name)}!
                    </h1>
                    <p style="margin:0;font-size:13px;color:#cbd5e1;">
                      We have received your message and our engineering team will get back to you shortly.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="padding:22px 28px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f9f0;border:1px solid #d5e6cb;border-radius:12px;margin-bottom:16px;">
                      <tr>
                        <td style="padding:14px 18px;">
                          <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#367c08;margin-bottom:4px;">
                            Enquiry Summary
                          </div>
                          <div style="font-size:14px;color:#11231a;">
                            <strong>Service:</strong> ${escapeHtml(topic)}<br />
                            <strong>Submitted:</strong> ${escapeHtml(formattedIst)} IST
                          </div>
                        </td>
                      </tr>
                    </table>
                    <div style="background-color:#fafcf9;border:1px solid #e5ece2;border-left:4px solid #367c08;border-radius:10px;padding:14px 16px;margin-bottom:18px;">
                      <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#64748b;margin-bottom:6px;">
                        Your Message
                      </div>
                      <p style="margin:0;font-size:13px;line-height:1.6;color:#1f2937;white-space:pre-wrap;">${escapeHtml(message)}</p>
                    </div>
                    <p style="margin:0 0 14px;font-size:13px;color:#475569;line-height:1.6;">
                      Need immediate assistance? Call or WhatsApp us at
                      <a href="tel:+918526224354" style="color:#143d2b;font-weight:700;text-decoration:none;">+91 8526 224354</a>.
                    </p>
                  </td>
                </tr>
                <tr>
                  <td style="background-color:#f8faf7;border-top:1px solid #e5ece2;padding:16px 28px;">
                    <p style="margin:0;font-size:11px;line-height:1.5;color:#64748b;">
                      <strong style="color:#143d2b;">SKI Construction</strong> · Er. D. Satheeshkumar (Registered LBS Engineer)<br />
                      Near MLA Office, Krishnasamypuram, Kinathukadavu, Coimbatore – 642109, Tamil Nadu
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
      `;

      try {
        await transporter.sendMail({
          from: `"SKI Construction" <${from}>`,
          to: email,
          replyTo: from,
          subject: "We Received Your Enquiry – SKI Construction",
          text: ackText,
          html: ackHtml,
        });
      } catch (ackErr) {
        console.error(
          "Customer acknowledgement email error:",
          ackErr instanceof Error ? ackErr.message : "Unknown error",
        );
      }
    }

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
