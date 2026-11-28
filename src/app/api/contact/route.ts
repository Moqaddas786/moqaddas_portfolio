import { NextResponse } from "next/server";
import { validateContactForm, type ContactPayload } from "@/lib/validation";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipBuckets = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipBuckets.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipBuckets.set(ip, timestamps);

  // Prevent unbounded memory growth across long-lived warm serverless instances
  if (ipBuckets.size > 1000) {
    const oldestKey = ipBuckets.keys().next().value;
    if (oldestKey) ipBuckets.delete(oldestKey);
  }
  return false;
}

function noStoreJson(body: Record<string, unknown>, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

/**
 * Hardened server-side contact form handler.
 * Enforces Content-Type, body size limit, rate limiting, honeypot check,
 * input sanitization, HTTPS-only webhooks, and request timeouts.
 */
export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return noStoreJson(
      { ok: false, message: "Content-Type must be application/json." },
      415
    );
  }

  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return noStoreJson(
      {
        ok: false,
        message: "Too many submissions from this IP. Please try again later.",
      },
      429
    );
  }

  let rawText = "";
  try {
    rawText = await request.text();
  } catch {
    return noStoreJson({ ok: false, message: "Unable to read request body." }, 400);
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return noStoreJson({ ok: false, message: "Request payload too large." }, 413);
  }

  let body: Partial<ContactPayload>;
  try {
    body = JSON.parse(rawText) as Partial<ContactPayload>;
  } catch {
    return noStoreJson({ ok: false, message: "Invalid JSON payload." }, 400);
  }

  const validation = validateContactForm(body);
  if (validation.isBot) {
    return noStoreJson({
      ok: true,
      message: "Message processed.",
    });
  }

  if (!validation.valid) {
    return noStoreJson(
      {
        ok: false,
        message: "Validation failed. Please check the form fields.",
        errors: validation.errors,
      },
      400
    );
  }

  const { name, email, subject, message } = validation.sanitized;

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const contactToEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Portfolio Contact <onboarding@resend.dev>";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (resendApiKey && contactToEmail) {
    try {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        return noStoreJson(
          {
            ok: false,
            message:
              "The configured email service could not deliver the message right now.",
          },
          502
        );
      }

      return noStoreJson({
        ok: true,
        message: "Message delivered successfully. Thank you for reaching out!",
      });
    } catch {
      return noStoreJson(
        {
          ok: false,
          message: "Failed to reach the configured email delivery service.",
        },
        502
      );
    }
  }

  if (webhookUrl) {
    if (!webhookUrl.startsWith("https://")) {
      return noStoreJson(
        {
          ok: false,
          message: "Webhook configuration error: HTTPS URL is required.",
        },
        500
      );
    }

    try {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(8000),
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!webhookResponse.ok) {
        return noStoreJson(
          {
            ok: false,
            message: "The configured contact webhook returned an error.",
          },
          502
        );
      }

      return noStoreJson({
        ok: true,
        message: "Message delivered successfully. Thank you for reaching out!",
      });
    } catch {
      return noStoreJson(
        {
          ok: false,
          message: "Failed to reach the configured contact webhook.",
        },
        502
      );
    }
  }

  return noStoreJson(
    {
      ok: false,
      configured: false,
      message:
        "Contact backend not configured: your message was validated, but no email provider is active yet.",
      docsHint:
        "Configure RESEND_API_KEY + CONTACT_TO_EMAIL or CONTACT_WEBHOOK_URL in Vercel Environment Variables (see .env.example and DEPLOYMENT.md).",
    },
    503
  );
}
