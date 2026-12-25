# Deploying WEB TEAM SERVICES on Hostinger

This repository supports **all three** Hostinger hosting environments cleanly:

---

## Option 1: Hostinger Business / Cloud Hosting (Node.js Web App — Recommended)

Hostinger's Business and Cloud plans include **Node.js Web App** hosting connected directly to GitHub, which runs the full Next.js server (`/` + `/services` + `/contact` + `/api/contact`).

1. Open **Hostinger hPanel → Websites → Add Website → Node.js Web App**.
2. Connect your GitHub repository: **`worldbuildingofficial/Web-Team-Services`** (branch: **`main`**).
3. Verify build & start settings:
   - **Framework:** `Next.js`
   - **Node.js Version:** `22.x` or `24.x` (declared in `package.json` `engines`)
   - **Build Command:** `npm run build`
   - **Start Command:** `npm run start`
4. Add **Environment Variables** in Hostinger hPanel:
   - `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`
   - Optional email/webhook vars from `.env.example` (`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`, or `ENQUIRY_WEBHOOK_URL`) — if omitted, enquiries are still saved server-side to `data/enquiries.jsonl`.
5. Click **Deploy** and attach your custom domain in hPanel.

---

## Option 2: Hostinger Shared Web Hosting (`public_html` Static + PHP)

If your Hostinger plan only has traditional **Shared Web Hosting** (Apache/LiteSpeed + PHP, without Node.js):

1. Build the Hostinger static package locally:
   ```bash
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run build:hostinger-static
   ```
   *(On Windows PowerShell: `$env:NEXT_PUBLIC_SITE_URL="https://yourdomain.com"; npm.cmd run build:hostinger-static`)*
2. This generates **`hostinger-public_html.zip`** (and `hostinger-out/`), containing:
   - All static HTML/CSS/JS pages (`/`, `/services`, `/contact`, `/404.html`, `/sitemap.xml`, `/robots.txt`, `/opengraph-image`)
   - `.htaccess` (HTTPS redirect, clean URLs for `/services` & `/contact`, caching, and routing `/api/contact` → `/api/contact.php`)
   - `api/contact.php` (PHP 8 enquiry handler with validation, honeypot/timing spam protection, rate limiting, `data/enquiries.jsonl` persistence, and PHP `mail()` support)
3. Open **Hostinger hPanel → Files → File Manager → `public_html`**.
4. Upload **`hostinger-public_html.zip`** into `public_html` and click **Extract** (make sure `.htaccess` is extracted directly inside `public_html/.htaccess`).
5. *(Optional Email Alerts)* Open `public_html/api/contact.php` and set `$TO_EMAIL` to your Hostinger domain email (e.g. `contact@yourdomain.com`).

---

## Option 3: Hostinger VPS (Ubuntu + PM2 + Nginx)

1. SSH into your Hostinger VPS and install Node.js 22+ and PM2:
   ```bash
   git clone https://github.com/worldbuildingofficial/Web-Team-Services.git
   cd Web-Team-Services
   npm ci
   NEXT_PUBLIC_SITE_URL=https://yourdomain.com npm run build
   pm2 start npm --name "web-team-services" -- start
   pm2 save
   ```
2. Configure Nginx as a reverse proxy to `http://127.0.0.1:3000` with SSL (`certbot --nginx -d yourdomain.com`).
