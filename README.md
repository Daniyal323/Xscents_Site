# Xscents — Perfume reimagined

A unique, animated e-commerce website for the **Xscents** perfume brand. Built with Next.js 14, Tailwind CSS, Framer Motion, and Zustand.

## Features

- **Frontend**
  - Dark, luxurious theme with amber/gold accents
  - Animated hero, floating orbs, gradient text, glass nav
  - Homepage: hero, scent journey, featured products, CTA
  - Shop: category filters, sort, creative product cards
  - Product detail: scent notes (top/heart/base), size selector, add to cart
  - Cart: quantity controls, remove, persist (localStorage)
  - Checkout: form + order summary, place order
  - Order confirmation with order ID
  - About page
  - Responsive layout and mobile menu

- **Backend**
  - `GET /api/products` — list products (optional `?category=`, `?featured=true`, `?slug=`)
  - `POST /api/orders` — create order (email, name, address, items, total)
  - `GET /api/orders?id=...` — fetch single order (for confirmation)
  - In-memory order store (replace with DB in production)

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Tech stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (custom Xscents theme)
- **Framer Motion** (animations)
- **Zustand** (cart state + persist)

## Adding real product images

Place images in `public/images/` (e.g. `midnight-oud.jpg`) and ensure `product.image` and `product.images` in `src/data/products.ts` point to `/images/...`. Update `ProductImage` to use `next/image` with these paths when ready.

## Production notes

- Replace in-memory orders in `src/app/api/orders/route.ts` with a database (e.g. PostgreSQL, MongoDB).
- Add payment (e.g. Stripe) in checkout.
- Optional: add auth for account and order history.
