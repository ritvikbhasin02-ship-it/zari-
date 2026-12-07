# Zari

Pre-launch website for Zari, a heritage clothing house. "Made to last. Worn for life."

Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript. Fonts are self-hosted via Fontsource (no Google Fonts requests).

## Run

```bash
npm install
cp .env.example .env.local   # then edit
npm run build && npm start   # production check
npm run lint
```

(`npm run dev` also works on your own machine.)

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_MODE` | `preview` (default) / `prelaunch` / `live`. Preview is noindex, shows a "Preview" ribbon and "Sample piece" labels, and robots.txt disallows everything. |
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL, used for canonicals, sitemap, JSON-LD. |
| `NEXT_PUBLIC_TRUST_URL` | Link target for the footer Aangan line. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Contact email. |
| `SUBSCRIBE_ENDPOINT` | Where `/api/subscribe` forwards sign-ups (JSON POST). Success is shown only when it returns 2xx. Empty: "Sign-ups aren't open yet." |
| `NEXT_PUBLIC_GA_ID` | Analytics load only if this is set. |
| `CHECKOUT_PROVIDER`, `SHOPIFY_STOREFRONT_TOKEN`, `STRIPE_SECRET_KEY`, `RAZORPAY_KEY_SECRET` | Reserved for the checkout stubs in `src/lib/checkout.ts`. Checkout always returns "not configured" for now. |

## Structure

- `src/site.config.ts`: brand name, palette, flags, mode.
- `src/data/*.ts`: collections, products, journal, page copy, currency rates.
- `src/lib/commerce.ts`: product data layer (local now, Shopify Storefront later).
- `src/lib/checkout.ts`: disabled checkout and env-guarded adapter stubs.
- `src/app/og/route.tsx`: Open Graph image route. `sitemap.ts`, `robots.ts` follow the site mode.

Palette (only): ivory #F6F1E7, bottle-green #1E3A32, ink #17201C, brass #9A7F45, stone #D9D2C3. Tailwind's default colours are removed in `globals.css`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to vercel.com/new and import the repository.
3. Set the environment variables above (at minimum `NEXT_PUBLIC_SITE_MODE`, `NEXT_PUBLIC_SITE_URL`).
4. Deploy.
5. Add your domain under Project Settings, Domains, then update `NEXT_PUBLIC_SITE_URL` and redeploy.

Keep `NEXT_PUBLIC_SITE_MODE=preview` until the site is ready to be found by search engines. Read `INPUTS_NEEDED.md` before switching to `prelaunch`.
