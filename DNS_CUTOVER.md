# DNS Cutover Guide — Migrating `rawfirm.com` from Squarespace to Vercel

> Keep the existing Squarespace subscription active until SSL verification and full live testing on Vercel succeed.

## 1. Pre-Cutover Backup (Critical — Protect Email)
Before editing any DNS record, export or screenshot every existing record in your domain registrar / Squarespace DNS panel:
- **`MX` records** (required to keep `info@rawfirm.com` and `JRawlins@RawFirm.com` receiving mail)
- **`TXT` records** (SPF, DKIM, DMARC, Google Workspace / Microsoft 365 verification)
- **Do NOT delete or overwrite `MX`, `SPF`, `DKIM`, or `DMARC` records.**

## 2. Configure Project & Domains in Vercel
1. Deploy the repository to Vercel (`dist` output directory, Vite preset).
2. Optional: Add `VITE_CONTACT_WEBHOOK_URL` in **Project Settings → Environment Variables** if wiring a live form backend (e.g., Formspree, Resend, or a Vercel Serverless Function).
3. Under **Project Settings → Domains**, add:
   - `rawfirm.com`
   - `www.rawfirm.com` (configure redirect to apex or vice versa, matching your preferred canonical URL).

## 3. Update DNS Records at Registrar
Replace **only** the website-pointing records (`A` and `www` `CNAME`) with the exact values shown in Vercel's Domains dashboard:
- **`A` record** for `@` (root): `76.76.21.21` (or the current IP displayed by Vercel)
- **`CNAME` record** for `www`: `cname.vercel-dns.com` (or the project-specific target displayed by Vercel)

Lower TTL to `300` seconds 24 hours before cutover if possible for faster propagation and rollback.

## 4. Post-Cutover Verification Checklist
- [ ] `https://rawfirm.com` loads the new React/Vite app with a valid SSL certificate.
- [ ] `https://rawfirm.com/admin` loads the Client Portal route cleanly (SPA rewrite check).
- [ ] `https://www.rawfirm.com` redirects cleanly with zero SSL warnings.
- [ ] Send a test email to both `info@rawfirm.com` and `JRawlins@RawFirm.com` to confirm mail flow is uninterrupted.
- [ ] Submit a live test through `#contact` once `VITE_CONTACT_WEBHOOK_URL` is configured.
- [ ] Check security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).

## 5. Rollback Plan
If any unexpected issue appears after DNS cutover, restore the backed-up Squarespace `A` and `CNAME` records. With a low TTL, rollback typically takes 5–15 minutes.

## 6. Privacy & Cookies Note (Optional Phase 2)
The current build loads **zero** tracking cookies or analytics scripts, so no cookie banner is required for MVP launch. If the firm later adds Google Analytics, Meta Pixel, or similar tools, integrate a lightweight free consent manager (such as **Klaro** or **CookieYes** free tier) to block non-essential scripts until user consent.
