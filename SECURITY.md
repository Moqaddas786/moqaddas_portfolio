# Security Architecture & Audit Report

This document summarizes the security controls implemented across **Moqaddas Akmal's Portfolio** (`src/` Next.js App Router edition and `static-site/` static browser edition).

---

## 1. HTTP Security Headers (`next.config.ts` & `vercel.json`)

All Next.js responses include the following defensive headers:

| Header | Policy | Protection |
| --- | --- | --- |
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests` | Mitigates XSS, clickjacking, mixed content, and unauthorized form targets |
| `X-Frame-Options` | `DENY` | Prevents iframe embedding / clickjacking |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits cross-origin URL leakage |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), browsing-topics=()` | Disables unneeded browser hardware/tracking APIs |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Enforces HTTPS on production domains (Vercel) |
| `poweredByHeader` | `false` | Suppresses `X-Powered-By: Next.js` fingerprinting |
| SVG Image Sandboxing | `contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;"` | Prevents script execution inside optimized SVG images |
| `/api/*` Cache Policy | `Cache-Control: no-store` | Prevents caching of API responses |

---

## 2. API Route Hardening (`/api/contact`)

- **Strict `Content-Type` Enforcement:** Rejects non-JSON requests with HTTP `415`.
- **Payload Size Cap:** Rejects bodies larger than `16 KB` (`413`) to prevent memory exhaustion.
- **Sliding-Window Rate Limiting:** Limits repeated submissions per client IP (`5` requests per `10` minutes per warm instance) with bounded map size.
- **Honeypot Anti-Spam Field:** Hidden `website` field detects automated bot submissions.
- **Input Validation & CRLF Sanitization (`src/lib/validation.ts`):**
  - Strips ASCII control characters.
  - `sanitizeSingleLine` removes `\r` and `\n` from `name`, `email`, and `subject` to prevent email header injection.
  - Enforces strict length bounds and email regex validation.
- **SSRF & Timeout Protection:**
  - Enforces `https://` on `CONTACT_WEBHOOK_URL`.
  - Applies `AbortSignal.timeout(8000)` on outbound delivery calls.
- **Secret Isolation:** `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `CONTACT_WEBHOOK_URL` are read exclusively on the server and never prefixed with `NEXT_PUBLIC_`.

---

## 3. Frontend & Static Edition Hardening

- **Zero `dangerouslySetInnerHTML` / `eval()` / `new Function()`:** Verified across `src/` and `static-site/`.
- **Safe DOM Manipulation (`static-site/app.js`):** All dynamic elements are constructed using `document.createElement` and `textContent` (`innerHTML` eliminated), and all external/internal URLs pass through `safeUrl()` protocol allowlisting (`https://`, `http://`, `mailto:`, `./`, `/`, `#`).
- **External Link Safety:** All `target="_blank"` anchors use `rel="noopener noreferrer"`.

---

## 4. Verification Scope Note

- Static security pattern scans, JSON validation, `@/` import resolution, internal route verification, and asset checks were executed with Python 3.14.
- `npm run typecheck`, `npm run lint`, and `npm run build` must be run in an environment with Node.js 20+ (e.g., Vercel build servers or local Node.js).
