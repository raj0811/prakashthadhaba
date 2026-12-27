# Pratap The Dhaba, Mumbai

Next.js (App Router), TypeScript, Tailwind, GSAP, Motion and Zustand. No database, login or payments.

## Run it

```bash
npm install
npm run dev            # or: npm run build && npm start
```

Add `-- -p 4917` if port 3000 is busy.

| Command | What it does |
| --- | --- |
| `npm run typecheck` / `npm run lint` | Static checks |
| `npm test` | Order, totals, message and validation tests |
| `npm run test:e2e` | Browser tests and screenshots (after `build`; needs Google Chrome). Blocks WhatsApp and Instagram |
| `npm run qr -- https://your-domain.com` | PNG, SVG and A6 table card in `public/qr/` |

## Edit the business

| Change | File |
| --- | --- |
| Address, phone, hours, delivery/pickup, logo | `data/restaurant.ts` |
| Dishes, prices, sold out (`available: false`), portions, add-ons | `data/menu.ts` (one row per dish) |
| Section names and order | `data/categories.ts` |
| Photos and Instagram posts | `data/gallery.ts`, `public/food/` |

Portions and add-ons are supported but none are configured, because none are confirmed. Example, after the rows are mapped:

```ts
menu.find((m) => m.id === "tandoori-chicken-half")!.addOns = [{ id: "chutney", name: "Extra chutney", price: 45 }];
```

## Environment variables

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Digits with country code. **Leave unset until confirmed.** Without it, checkout offers "Copy order" and a phone number |
| `NEXT_PUBLIC_SITE_URL` | Final domain, used for canonical links, sitemap, Open Graph and structured data |

`.env.local` sets the candidate number for local preview only. Git and the Vercel CLI both ignore it.
Both variables are read at build time, so redeploy after changing them.

## Reviews

`data/reviews.ts` holds real reviews (empty for now). With it empty, dummy reviews appear only when `NEXT_PUBLIC_SAMPLE_REVIEWS=1`, as it is in `.env.local` for previews. Do not set it on the live site. Customer photos are stock; replace them with real guests who have agreed.

## Deploy to Vercel

1. Put the folder in a Git repository and import it at vercel.com/new, or run `npx vercel`.
2. Add the two environment variables to Production.
3. Add the domain, set `NEXT_PUBLIC_SITE_URL` to it, and redeploy.
4. Run `npm run qr -- https://that-domain` and print `public/qr/table-card.svg`.
5. The owner adds `https://that-domain/menu` to Google Business Profile, Instagram and WhatsApp Business.

## Confirm with the restaurant before launch

1. That +91 90290 72323 accepts WhatsApp orders.
2. **Prices.** Every price is Swiggy's listed price (27 December 2026), likely different from dine-in or direct order.
3. The menu itself: what is available, full/half portions, anything not on Swiggy.
4. Delivery area, charges and minimum order.
5. Address. The site uses the Google Business listing; District shows "Aver House, Link Road" and older directories still show Link Plaza.
6. Hours: 12–4 pm and 7 pm–1 am daily.
7. Spelling: "Pratap The Dhaba" (Instagram bio name) or "Pratap's The Dhaba" (Google).
8. Original logo file and their own photographs of food and interiors.
9. That the "23 years" wording and the three featured Instagram posts are fine to use. The 17 December reel is posted jointly with the Dubai account: check that it shows the Mumbai dining room, or swap it in `data/gallery.ts`.

## Choices worth knowing

- Lenis (smooth scrolling) was left out, so scrolling stays native on the menu.
- The map is a sketch, labelled not to scale; directions open Google Maps.
- There is no downloadable PDF menu; the restaurant has not supplied one.
- Customer details are never saved, so leaving checkout clears them.

Sources are listed in `data/sources.ts`, image licences in `docs/ASSETS.md`.
