# Rafu Calcutta — headless commerce

- `backend/` — WordPress + WooCommerce (Docker), exposed via REST API. Custom plugin: `rafu-headless`.
- `frontend/` — Next.js (App Router, TypeScript, Tailwind).

## Getting started

```bash
cp .env.example .env
docker compose up -d
docker compose --profile setup run --rm wpcli   # installs WP + WooCommerce
```
WP admin: http://localhost:8080/wp-admin (admin / `WP_ADMIN_PASSWORD`).
Create WooCommerce REST keys (WooCommerce > Settings > Advanced > REST API), then:

```bash
cd frontend
cp .env.example .env.local   # fill in WC_CONSUMER_KEY / WC_CONSUMER_SECRET
npm run dev                  # http://localhost:3000
```
