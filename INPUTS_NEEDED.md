# Inputs needed (every `// TODO_REAL_DATA:` in the code)

Find them all with: `grep -rn TODO_REAL_DATA src`

1. Contact email (`src/site.config.ts`, env `NEXT_PUBLIC_CONTACT_EMAIL`), studio address, response times (`contact/page.tsx`).
2. Legal entity name, address, social profile URLs (`src/site.config.ts`).
3. Aangan link: `NEXT_PUBLIC_TRUST_URL` (`Footer.tsx`).
4. Products: all 12 are SAMPLE pieces. Real names, copy, fabrics, techniques (`src/data/products.ts`).
5. Final GBP prices (`src/data/products.ts`).
6. Fit notes per product (`src/data/products.ts`).
7. Display exchange rates GBP/EUR/USD/INR (`src/data/currency.ts`).
8. Product photography replacing swatches (`ProductCard.tsx`, `products/[slug]/page.tsx`).
9. Lookbook photography, 6 frames (`lookbook/page.tsx`).
10. Craft photography, 3 cards plus home teaser (`craft/page.tsx`, `page.tsx`).
11. Founder / atelier image (`story/page.tsx`).
12. Hero artwork or photograph (`Art.tsx`), generic image-slot swap (`ImageSlot.tsx`).
13. Size chart measurements (`src/data/pages.ts`, `size-guide/page.tsx`).
14. Shipping rates, delivery times, duties, returns policy (`src/data/pages.ts`, `shipping-returns/page.tsx`).
15. Email consent wording, legal review (`src/data/pages.ts`, `SubscribeForm.tsx`).
16. Privacy policy and Terms full text, legal review (`privacy/page.tsx`, `terms/page.tsx`).
17. Journal posts: confirm dates, author, sign-off (`src/data/journal.ts`).
18. Commerce: Shopify Storefront adapter replacing local data (`src/lib/commerce.ts`).
19. Checkout: real provider implementation, still disabled (`src/lib/checkout.ts`).

Also needed outside the code: a `SUBSCRIBE_ENDPOINT` (e.g. an email-service form/webhook), a production domain for `NEXT_PUBLIC_SITE_URL`, optional `NEXT_PUBLIC_GA_ID`.
