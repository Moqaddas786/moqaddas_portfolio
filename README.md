# Moqaddas Akmal — Software Development Portfolio

A lightweight, security-hardened, SEO-ready personal portfolio website for **Moqaddas Akmal** (B.Tech Computer Science and Engineering, Galgotias University, 2026).

Includes two synchronized editions:
1. **Next.js App Router + TypeScript + Tailwind CSS (`src/`)** — production architecture tailored for **Vercel**.
2. **Zero-Install Static Browser Edition (`static-site/`)** — runs directly in Chrome or via Python `http.server` without requiring Node.js locally.

---

## Documentation Index

- **[DEPLOYMENT.md](./DEPLOYMENT.md)** — Step-by-step GitHub (`Moqaddas786`) upload & **Vercel** production hosting guide.
- **[SECURITY.md](./SECURITY.md)** — Full cybersecurity audit, CSP/HSTS headers, `/api/contact` hardening, and XSS protections.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 + CSS custom properties (dark-first with light/dark toggle)
- **Icons:** Lucide React
- **Animation:** Framer Motion (honoring `prefers-reduced-motion`) + lightweight CSS transforms

---

## Getting Started (Next.js Edition)

```bash
npm install
npm run typecheck && npm run lint && npm run build
npm run dev
```

For Replit:
```bash
npm run dev:replit
```

---

## Running Without Node.js (Static Browser Edition)

```bash
python -m http.server 3000 --directory static-site
```
Then open `http://localhost:3000` (or open `static-site/index.html` directly).

---

## Updating Portfolio Content

- **Next.js Edition:** Edit files in `src/data/` (`personal.ts`, `skills.ts`, `projects.ts`, `experience.ts`, `education.ts`, `certifications.ts`).
- **Static Browser Edition:** Edit `static-site/data.js`.
- **Resume PDF:** Stored at `public/resume/Moqaddas_Akmal_Resume.pdf` and `static-site/resume/Moqaddas_Akmal_Resume.pdf`.
- **Profile Image:** Stored at `public/images/profile/moqaddas-akmal.jpg` and `static-site/images/profile/moqaddas-akmal.jpg`.
