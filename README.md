# Plywood & Hardware Store — Website

React  + TypeScript + Vite + Tailwind CSS v4 + Motion + React Router. A catalogue and enquiry site (no prices, no checkout).

## Run it

```bash
npm install
npm run dev        # development at http://localhost:5173
npm run build      # production build → dist/
npm run preview    # preview the production build
```

Deploy `dist/` to any static host (Netlify, Vercel, Cloudflare Pages). SPA fallbacks are included (`public/_redirects` for Netlify/Cloudflare, `vercel.json` for Vercel).

## 1. Set your shop details — `src/config/site.ts`

Everything that identifies the shop lives here: name, tagline, phone, email, address, opening hours, Google Maps link, social links.

| Setting | What to do |
|---|---|
| `whatsappNumber` | Digits only, with country code, e.g. `"919876543210"`. Leave `""` and WhatsApp opens with the message ready but lets the customer choose the contact. |
| `phone` / `phoneHref` | Display text and the `tel:` number (digits with `+`). |
| `mapEmbedUrl` | In Google Maps: Share → Embed a map → copy the `src="…"` URL. |
| `formEndpoint` | Contact-form service URL (see below). |
| `images.hero / about / story` | Paths to the big photographs. |

The logo is a text wordmark in `src/components/common/Logo.tsx` — swap the SVG for an `<img>` of your real logo.

## 2. Add or edit products — `src/data/products.ts`

Copy any existing entry and change it:

```ts
item({
  id: "adhesive-006",                 // unique
  name: "Fevicol Marine",
  brand: "Fevicol",
  category: "Adhesives & Bonding",    // must match a category name exactly
  description: "Waterproof adhesive for marine plywood.",
  image: img("fevicol-marine"),       // → /public/images/products/fevicol-marine.webp
  featured: true,                     // shows in "From the shelves" on the home page
  additionalImages: [img("fevicol-marine-2")],
  specifications: [{ label: "Pack size", value: "1 kg" }],
  availability: "Enquire for availability",
})
```

Brands appear in the filters automatically. Remove a product by deleting its entry.
**Sample products came from your reference document.** Where the brand wasn't readable it is set to `Generic` — please correct names, brands and descriptions to match your stock.

## 3. Product images

1. Put the file in `public/images/products/` (use `.webp` or `.jpg`; about 700 px on the long side, plain/white background works best).
2. Point the product's `image` at it. If the file is missing, a neutral placeholder shows instead — nothing breaks.

## 4. Categories — `src/data/categories.ts`

Add an object (`slug`, `name`, `blurb`, `image`, `showOnHome`) and use its exact `name` in products. A category with no products shows an "enquire for range" state (Plywood & Boards starts this way — add plywood products when you have them). `showOnHome: true` places it in the home-page grid (8 fit the designed layout).

## 5. Contact form

The form validates, but it **does not claim success unless a real service receives it.** Until you set `formEndpoint` it shows "not connected — nothing has been sent" and offers a WhatsApp fallback. To connect: create a form at Formspree / Web3Forms / Getform, paste its endpoint URL into `formEndpoint`. The form POSTs JSON (`name, phone, email, product, message`).

## 6. Page copy

* About page copy: `src/data/about.ts` (kept free of invented history/statistics — add only true facts).
* Home page wording: `src/components/home/*`.

## 7. Photography

The hero and About images are generated plywood textures standing in for photographs. Replace `public/images/site/*.webp` (or change the paths in `site.ts`) with real photos of your shop, stock or carpentry work. Use a portrait image (~4:5) for the hero.

## Structure

```
src/
  config/site.ts        shop details, WhatsApp, form endpoint
  data/                 products.ts · categories.ts · about.ts
  components/           layout/ · home/ · products/ · common/
  pages/                Home · Products · About · Contact · NotFound
  hooks/                useProductFilters (URL-driven filters) · useScrolled · useLockBody
  lib/                  whatsapp.ts · contactForm.ts · utils.ts
public/images/          products/ · site/
```

Filters, search, sort and the open product are stored in the URL (`/products?category=locks-security&brand=Godrej&product=lock-001`), so links are shareable and the back button works.
