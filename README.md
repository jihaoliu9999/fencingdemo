# McLean Cornerstone Fencing website

First-draft website for McLean Cornerstone Fencing, a fence supply and installation company in Northern Virginia. A working prototype, not a production release.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

`npm run build` type-checks and writes the site to `dist/`. The site uses client-side routes, so the host must serve `index.html` for unknown paths. `npm run build:preview` writes a version to `dist-embed/` that runs inside a sandboxed frame.

## Deployment

The site is a static build and runs on Railway or any static host. An optional GitHub Pages workflow (`.github/workflows/deploy.yml`) can be run by hand. The build copies `index.html` to `404.html` so deep links work. `index.html` carries a `noindex` tag while the content is sample data; remove it at launch.

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages` | One file per route |
| `src/components` | Shared UI. `FenceDrawing` draws every fence style to scale; `Estimator` turns a length into a parts list |
| `src/data` | All content: `site.ts` (business details), `pricing.ts`, `products.ts`, `photos.ts`, `faqs.ts` |
| `src/lib` | Logic: material quantities, quote list, form checks, mock submission |
| `src/styles` | `tokens.css` sets color, type and spacing; the rest builds on it |

Stack: Vite, React, TypeScript, React Router and plain CSS. The font (Archivo) is bundled, so there are no third-party requests.

## Changing prices

Every price is in `src/data/pricing.ts`: the privacy fence parts, gates, hardware and the installation rates. Change a number there and the product pages, price list, estimator and quote totals all follow. To price a picket or ranch fence, give it a `price` in `src/data/products.ts` and extend `calculateTakeoff` in `src/lib/takeoff.ts` with its parts.

Products, sizes and set contents follow the supplier's site (typvcfence.com).

## Still to confirm before launch

- **Email, hours, response time and service areas:** `site.sample` in `src/data/site.ts`
- **Prices for the flat-top picket, pointed picket and ranch fences:** shown as "Price on request"
- **Installation scope, trade terms and company commitments:** tagged as drafts on the Residential, Wholesale and About pages
- **Photos:** supplier product photos. Confirm permission to use them, or replace them with your own projects

## Forms

Both forms validate and show a confirmation, but nothing is sent. To connect a backend, replace the body of `submitForm` in `src/lib/forms.ts`. The quote list is kept in the visitor's browser.
