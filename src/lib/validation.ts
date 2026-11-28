export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string; // Optional honeypot field — must remain empty
}

export interface ContactValidationResult {
  valid: boolean;
  isBot?: boolean;
  errors: Partial<Record<keyof ContactPayload, string>>;
  sanitized: Omit<ContactPayload, "website">;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips control characters and normalizes whitespace.
 */
export function sanitizeText(input: string, maxLength: number): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

/**
 * Single-line sanitizer preventing CRLF header injection in email subjects/headers.
 */
export function sanitizeSingleLine(input: string, maxLength: number): string {
  return sanitizeText(input, maxLength).replace(/[\r\n]+/g, " ");
}

export function validateContactForm(
  raw: Partial<ContactPayload>
): ContactValidationResult {
  const honeypot = sanitizeSingleLine(String(raw.website ?? ""), 100);
  if (honeypot.length > 0) {
    return {
      valid: false,
      isBot: true,
      errors: {},
      sanitized: { name: "", email: "", subject: "", message: "" },
    };
  }

  const sanitized = {
    name: sanitizeSingleLine(String(raw.name ?? ""), 100),
    email: sanitizeSingleLine(String(raw.email ?? ""), 160).toLowerCase(),
    subject: sanitizeSingleLine(String(raw.subject ?? ""), 150),
    message: sanitizeText(String(raw.message ?? ""), 2500),
  };

  const errors: Partial<Record<keyof ContactPayload, string>> = {};

  if (sanitized.name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_REGEX.test(sanitized.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (sanitized.subject.length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }

  if (sanitized.message.length < 15) {
    errors.message =
      "Please share a few more details in your message (at least 15 characters).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}
