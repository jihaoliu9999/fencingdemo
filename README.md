# Fenceaholic website

First-draft website for Fenceaholic, a fence supply and installation company in Northern Virginia. A working prototype, not a production release.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

`npm run build` type-checks and writes the site to `dist/`. The site uses client-side routes, so the host must serve `index.html` for unknown paths. `npm run build:preview` writes a version to `dist-embed/` that runs inside a sandboxed frame.

## Deployment

Every push to the default branch builds and deploys to GitHub Pages (`.github/workflows/deploy.yml`). The build copies `index.html` to `404.html` so deep links work. `index.html` carries a `noindex` tag while the content is sample data; remove it at launch.

## What is here

| Path | What it holds |
| --- | --- |
| `src/pages` | One file per route |
| `src/components` | Shared UI. `FenceDrawing` draws every fence style to scale; `Estimator` turns a length into a parts list |
| `src/data` | All content: `site.ts` (business details), `products.ts`, `photos.ts`, `faqs.ts` |
| `src/lib` | Logic: material quantities, quote list, form checks, mock submission |
| `src/styles` | `tokens.css` sets color, type and spacing; the rest builds on it |

Stack: Vite, React, TypeScript, React Router and plain CSS. The font (Archivo) is bundled, so there are no third-party requests.

## Sample data to replace before launch

Confirmed by the brief: the company name, the region, the two divisions, supplier-direct pricing, and that installation is offered. Everything else is a placeholder:

- **Contact details, hours, response time and service areas:** `site.sample` in `src/data/site.ts`
- **Product range, specs, material and installation prices:** `src/data/products.ts`
- **Quantity rules and height pricing:** `src/lib/takeoff.ts`
- **Installation scope, trade terms and company commitments:** the Residential, Wholesale and About pages, tagged as drafts on the page
- **Photos:** stand-ins under CC BY 2.0, credited at `/credits`. None show Fenceaholic work

## Forms

Both forms validate and show a confirmation, but nothing is sent. To connect a backend, replace the body of `submitForm` in `src/lib/forms.ts`. The quote list is kept in the visitor's browser.
