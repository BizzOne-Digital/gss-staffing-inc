# GSS Staffing Inc: Website

Marketing website for GSS Staffing Inc (HR and Recruitment Agency, Brampton, ON).
Five static pages and one registration API that stores form submissions in MongoDB. There is no admin panel or authentication.

**Stack:** Next.js 16 (App Router, Turbopack), TypeScript, Tailwind CSS v4, MongoDB Atlas + Mongoose, React Hook Form + Zod, Lucide icons, optional Nodemailer.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
```

Quality checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The public pages work without any environment variables. The form returns a friendly error until `MONGODB_URI` is set.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `MONGODB_URI` | For the form | MongoDB Atlas connection string (server-only) |
| `NEXT_PUBLIC_SITE_URL` | For production | e.g. `https://www.example.com`. Enables canonical URLs and absolute sitemap/OG links |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `CONTACT_RECEIVER_EMAIL` | Optional | Email notification after each saved registration. All six are needed to enable it |

Spam protection and rate limiting need no extra variables.

## Updating content

| What | Where |
|---|---|
| Phone, email, address, social links | `config/site.ts` (phone/email/social stay hidden while empty) |
| Navigation and CTA targets | `config/navigation.ts` |
| Images | `config/images.ts`, `data/industries.ts`. To replace a photo, overwrite the file in `public/images/` with one of the same name and ratio |
| Industries, services, FAQs, values, process steps | `data/*.ts` |

## Registration API

`POST /api/registrations` (JSON). The route runs these steps in order:

1. Content-type and body size checks (10 KB limit, returns 413)
2. Rate limit: 5 requests per IP per 10 minutes, per server instance (returns 429)
3. Strict Zod validation shared with the client form. Unknown fields are rejected (returns 400)
4. Spam checks: a hidden honeypot field and a minimum fill time. Spam gets a silent success and nothing is stored
5. Connect to MongoDB (cached connection) and store one `Registration` document (returns 201)
6. If SMTP is configured, send the notification email after the response. An email failure never affects the saved record

The site has no GET, list, edit, or delete endpoints. To view submissions, use MongoDB Atlas → Browse Collections → `registrations`.

> **Rate limiting note:** the limiter is in-memory, so each warm Vercel instance keeps its own count. That stops bursts without extra services. If you need a global limit, replace `lib/rate-limit.ts` with a shared store such as Upstash Redis. The function signature stays the same.

## Deploying to Vercel

1. Import the repository in Vercel.
2. Add the environment variables above.
3. In MongoDB Atlas → Network Access, allow Vercel to connect (`0.0.0.0/0`, or use the Vercel integration).
4. Deploy. All five pages are statically prerendered. Only `/api/registrations` runs on demand.

## Photography

The initial photos come from Unsplash (free licence). They are cropped and stored locally as WebP in `public/images/`. Replace them with the client's own photography when it is available.
