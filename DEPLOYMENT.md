# Production Deployment Guide (GitHub + Vercel)

Follow these steps to push your portfolio to **GitHub (`Moqaddas786`)** and deploy it to production on **Vercel**.

---

## Step 1: Upload / Push Project to GitHub (`https://github.com/Moqaddas786`)

### Option A — Upload directly in your browser (no Git install needed)
1. Sign in to GitHub as **Moqaddas786** and open **[https://github.com/new](https://github.com/new)**.
2. Create a repository (for example: `portfolio`) without initializing a README or `.gitignore`.
3. Click **"uploading an existing file"**.
4. Drag and drop the project files from `c:\Users\Mehnaz\OneDrive\Documents\Desktop\MY portfolio` (you can skip `my_portfolioio`) and click **Commit changes**.

### Option B — Push via Git CLI
Install Git from **[https://git-scm.com/download/win](https://git-scm.com/download/win)** and run:
```powershell
cd "c:\Users\Mehnaz\OneDrive\Documents\Desktop\MY portfolio"
git init
git add .
git commit -m "Production-ready portfolio for Moqaddas Akmal"
git branch -M main
git remote add origin https://github.com/Moqaddas786/portfolio.git
git push -u origin main
```

---

## Step 2: Deploy on Vercel

1. Sign in to **[https://vercel.com/](https://vercel.com/)** using your **GitHub** account.
2. Click **Add New → Project** and select **`Moqaddas786/portfolio`**.
3. Keep the auto-detected settings:
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Build Command:** `npm run build`
   - **Install Command:** `npm install`
4. *(Optional — to make the Contact Form send real emails)* Add these **Environment Variables** in Vercel Project Settings:
   - `RESEND_API_KEY`: Your Resend API key
   - `CONTACT_TO_EMAIL`: `moqaddasakmal@gmail.com`
   - `CONTACT_FROM_EMAIL`: Verified sender email in Resend
   - `NEXT_PUBLIC_SITE_URL`: Your final production URL (optional — Vercel auto-populates `VERCEL_PROJECT_PRODUCTION_URL` otherwise)
5. Click **Deploy**. Vercel will run `npm install` and `npm run build` in the cloud and give you your live HTTPS URL (e.g., `https://portfolio-moqaddas786.vercel.app`).

---

## Step 3: Post-Deployment Verification Checklist

- [ ] Open `/` and verify Hero, profile image, and Resume PDF download (`Moqaddas_Akmal_Resume.pdf`).
- [ ] Test all routes: `/about`, `/projects`, `/projects/simple-calculator-c`, `/experience`, `/skills`, `/certifications`, `/contact`, `/privacy`.
- [ ] Verify `/sitemap.xml` and `/robots.txt` return valid responses with your Vercel domain.
- [ ] Submit the Contact form on `/contact` (returns clear setup notice until `RESEND_API_KEY` is added, or delivers email once configured).
- [ ] Check browser DevTools Console and Security Headers (`Content-Security-Policy`, `X-Frame-Options`, `Strict-Transport-Security`).
