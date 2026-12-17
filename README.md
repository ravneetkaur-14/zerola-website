<h1 align="center">ZEROLA</h1>
<p align="center"><em>Designer Bags &nbsp; · &nbsp; Makeup &nbsp; · &nbsp; Signature Scents</em></p>

<p align="center">
  <img alt="React 18" src="https://img.shields.io/badge/React-18-651D35?style=flat-square&logo=react&logoColor=white">
  <img alt="TypeScript 5" src="https://img.shields.io/badge/TypeScript-5-651D35?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Tailwind CSS 3" src="https://img.shields.io/badge/Tailwind_CSS-3-651D35?style=flat-square&logo=tailwindcss&logoColor=white">
  <img alt="Vite 5" src="https://img.shields.io/badge/Vite-5-651D35?style=flat-square&logo=vite&logoColor=white">
</p>

**Zerola** is a fashion and beauty storefront that pairs an editorial homepage with a searchable catalog. Explore Saint Laurent and Gucci handbags, compare fragrances from YSL Beauty and Gucci Beauty, or save a makeup shade for later.

[Run locally](#run-locally) · [Try the storefront](#try-the-storefront) · [Explore the code](#explore-the-code)

## Try the storefront

1. **Browse by house.** In *The Designer Edit*, switch between Saint Laurent and Gucci to compare the Le 5 à 7 and Jackie 1961 bags.
2. **Explore a collection.** Sort products by name or price, or search for a fragrance like *Libre*. Prices are displayed in Indian rupees (₹).
3. **Choose a variant.** Open a product to see its options, add your selection to the bag and adjust the quantity. Quick Add is also available on product cards.
4. **Come back later.** Save an item to your wishlist and refresh the page. Zerola keeps both the wishlist and bag in the browser’s `localStorage` when storage is available.

> Zerola is an independent frontend demo. The bag simulates shopping, and product pages link to official brand sites. Zerola does not process payments or place orders.

## Run locally

Install Git, Node.js and npm. Node.js 22 is a suitable starting point.

```bash
git clone https://github.com/ravneetkaur-14/zerola-website.git
cd zerola-website/zerola-storefront
npm ci
npm run dev
```

Open the local URL printed by Vite, typically [http://localhost:5173](http://localhost:5173). Keep an internet connection for externally hosted images.

### Build and preview

Run these commands from `zerola-storefront/`, where `package.json` lives.

| Command | Purpose |
| --- | --- |
| `npx tsc --noEmit` | Check TypeScript without writing output files. |
| `npm run build` | Run TypeScript and build the production site in `dist/`. |
| `npm run preview` | Serve the latest production build locally. |

For static hosting, set the **root directory** to `zerola-storefront`, the **build command** to `npm run build` and the **publish directory** to `dist`.

## Explore the code

| Source | What to look for |
| --- | --- |
| [App.tsx](./zerola-storefront/src/App.tsx) | Page navigation, search, wishlist and bag state |
| [catalog.ts](./zerola-storefront/src/catalog.ts) | Products, variants, images, brand filters and INR formatting |
| [pages.tsx](./zerola-storefront/src/pages.tsx) | Homepage, collections, sorting and product details |
| [components.tsx](./zerola-storefront/src/components.tsx) | Reusable product cards, filter controls and drawers |
| [hooks.ts](./zerola-storefront/src/hooks.ts) | Scroll progress and reduced-motion preferences |
| [index.css](./zerola-storefront/src/index.css) | Global styles and Tailwind CSS integration |

**How the brand filters work**  
The catalog keeps each product’s original label while grouping it under its fashion house. Selecting **Saint Laurent** includes YSL Beauty, and selecting **Gucci** includes Gucci Beauty. To change these groups, edit `BRAND_FILTER_MAP` in `catalog.ts`.

---

Developed by [Ravneet Kaur](https://github.com/ravneetkaur-14) · Independent portfolio project with no affiliation to the featured brands.
