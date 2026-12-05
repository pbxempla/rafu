# Rafu Calcutta — headless storefront

Next.js frontend (App Router, TypeScript, Tailwind) for the Rafu Calcutta store.
The WordPress/WooCommerce backend is hosted separately and consumed over its REST API.

## Getting started

```bash
cd frontend
cp .env.example .env.local   # set NEXT_PUBLIC_WP_URL, WC_CONSUMER_KEY, WC_CONSUMER_SECRET
npm install
npm run dev                  # http://localhost:3000
```
