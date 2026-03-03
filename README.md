# Gems United Storefront

A **Shopify Headless Storefront** built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.

Built as a portfolio/interview project demonstrating proficiency in:

- ✅ **TypeScript** — strict types, generics, utility types
- ✅ **React.js / Next.js** — App Router, Server Components, SSR/SSG
- ✅ **Shopify Storefront API** — GraphQL queries/mutations, cart management
- ✅ **Headless Commerce** — decoupled frontend architecture
- ✅ **SEO** — metadata, JSON-LD structured data, sitemap, robots.txt, Open Graph
- ✅ **Performance** — Image optimization, code splitting, streaming
- ✅ **Tracking & Analytics** — GA4, Facebook Pixel, TikTok Pixel
- ✅ **Responsive Design** — Mobile-first with Tailwind CSS
- ✅ **Accessibility** — Semantic HTML, ARIA labels, skip navigation
- ✅ **Testing** — Vitest (unit), React Testing Library, Playwright (E2E)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server (mock mode by default)
npm run dev

# Open http://localhost:3000
```

## Mock Mode

The app runs in **mock mode** by default (no Shopify credentials needed). It uses fixture data from `lib/mock/data/products.json`.

To connect to a real Shopify store, update `.env.local`:

```
SHOPIFY_STORE_DOMAIN=your-store.myshopify.com
SHOPIFY_STOREFRONT_ACCESS_TOKEN=your-token
SHOPIFY_MOCK_MODE=false
```

## Project Structure

```
app/                    # Next.js App Router pages
  (store)/              # Store routes (home, products, cart, search)
  api/cart/             # Cart API routes (server-side, cookie-based)
components/
  analytics/            # GA4, Meta Pixel, TikTok Pixel
  cart/                 # Cart UI components
  layout/               # Header, Footer, SkipToContent
  product/              # ProductCard, Gallery, VariantSelector, etc.
  seo/                  # JsonLd, Breadcrumbs
  ui/                   # Reusable UI components (Button, Spinner)
lib/
  shopify/              # Storefront API client, queries, types, transformers
  mock/                 # Mock data for demo mode
  analytics/            # Analytics config & ecommerce events
  cart/                 # Cart cookie management
  seo/                  # SEO helpers (metadata, JSON-LD)
  utils/                # Utility functions (money formatting)
tests/
  unit/                 # Vitest unit tests
  e2e/                  # Playwright E2E tests
```

## Testing

```bash
# Unit tests
npm run test:unit

# E2E tests (requires dev server)
npm run test:e2e
```

## Tech Stack

| Category | Technology |
|----------|-----------|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 |
| API | Shopify Storefront API (GraphQL) |
| Unit Testing | Vitest + React Testing Library |
| E2E Testing | Playwright |
| Analytics | GA4, Meta Pixel, TikTok Pixel |
