# Duban Ronald

Marketing site for Duban Ronald, a paid media agency running Meta and Google Ads for business owners who are spending on ads and not seeing the leads to show for it. Live at [dubanronald.com](https://dubanronald.com).

The pitch is simple: ad spend isn't the same as lead generation. Most accounts leak qualified buyers somewhere between the click and the contact form, and the site's job is to make that case fast, then get someone to write in.

## What's in the box

- Bilingual home: Spanish at `/es`, English at `/en`. `/` sends Spanish browsers to `/es` and everyone else to `/en`
- Native lead form that writes to a Google Sheet through an Apps Script web app (`/api/lead`), then sends a Meta Conversions API Lead with a hashed phone when the visitor accepted marketing cookies
- Consent Mode v2 banner; GA4, Meta Pixel and Microsoft Clarity load through GTM only after consent
- Copy for both languages lives in `lib/content.ts`

## Stack

- Next.js 16, App Router
- React 19
- TypeScript, strict mode
- Tailwind CSS v4 (`@import "tailwindcss"` in `globals.css`, no config file)
- Gloock for display type, Work Sans for body copy
- Deployed on Vercel

## Environment variables

| Name | What it is |
| --- | --- |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager web container |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel ID, also used by the Conversions API |
| `META_CAPI_ACCESS_TOKEN` | Conversions API token (sensitive) |
| `LEADS_WEBHOOK_URL` | Apps Script web app URL that writes to the Leads sheet |
| `LEADS_WEBHOOK_SECRET` | Shared secret checked by that script (sensitive) |

## Running it locally

```bash
npm install
npm run dev
```

```bash
npm run build       # production build
npx tsc --noEmit    # typecheck
npm run lint        # eslint
```

## Structure

```
app/
  es/, en/           home pages and cookie policy (EN cookies at /cookies)
  api/lead/          form endpoint: Google Sheet + Conversions API
  api/meta/capi/     Conversions API for contact clicks
components/
  home/              home sections, phone illustration, lead form
lib/
  content.ts         all home copy, ES and EN
  capi.ts            Conversions API helper (server)
  consent.ts         Consent Mode v2
  tracking.ts        dataLayer events
```
