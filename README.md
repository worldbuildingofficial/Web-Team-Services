# Web-Team-Services

Corporate 3D website for **WEB TEAM SERVICES** (`Software Development & Digital Solutions`), based in Ongole, Andhra Pradesh, India.

> "Building Digital Solutions. Empowering Businesses."
> "Your Technology Partner for Digital Growth."

## Pages

1. **Home (`/`)** — Interactive 3D Hero (React Three Fiber / Three.js + GSAP), Company Introduction, 6 Services Overview cards, Why Choose Us, Technology Ecosystem, 6-step Work Process timeline, and Final CTA.
2. **Services (`/services`)** — Detailed alternating sections for Software Development, Mobile App Development, Website Development, Digital Marketing, SEO, and AI Cinematic Ads, each with service-specific WhatsApp enquiries.
3. **Contact (`/contact`)** — Validated Project Enquiry form backed by `POST /api/contact` (Zod validation, honeypot + timing anti-spam, rate limiting, optional Resend email / webhook / local JSONL persistence), Ongole contact details (`+91 7901394765`), WhatsApp CTA, and embedded Ongole map.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run lint
npm run build
npm run start
```

See `.env.example` for optional `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, and `ENQUIRY_WEBHOOK_URL` configuration.
