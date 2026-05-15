# E-Commerce Demo (PERN + React)

This repository contains a professional, demo-ready e-commerce application with a Node/Express backend and a React + Vite frontend. It demonstrates the core flows of an online storefront: product listing, product details, cart management, checkout, and order creation.

Loom walkthrough: https://www.loom.com/share/22d163bb666c4243b91f36be193b9073c

[![Watch the Loom walkthrough](image.png)](https://www.loom.com/share/22d163bb666c4243b91f36be193b9073c)

Click the preview above to open the demo video.

## Table of contents

- **Overview**
- **Key features**
- **Architecture & structure**
- **Quick start (local)**
- **Environment & configuration**
- **API reference (high level)**
- **Development notes**
- **Contributing**
- **License & contact**

## Overview

This demo is designed for presentations, interviews, and prototypes. The codebase is intentionally modular to highlight best practices:

- Clear separation of backend controllers, models, and routes.
- Reusable React components and pages maintained under `frontend/src/`.
- A `CartContext` provider for consistent cart state across the app.

## Key features (detailed)

- **Product Catalog** — Browse products with thumbnails, titles, prices, and short descriptions.
- **Product Detail** — Detailed product pages with full description, image gallery, and add-to-cart action.
- **Shopping Cart** — Add/remove items, update quantities, and persist cart state using the React context provider.
- **Checkout & Orders** — Submit order data to the backend; the backend saves and exposes orders for later retrieval.
- **Dark Mode** — Toggle between light and dark themes via `DarkModeToggle` component.
- **Responsive Design** — UI adapts for mobile and desktop screen sizes.
- **Developer-focused Layout** — Clean folder structure to make it easy to extend (add auth, payments, admin).

## Architecture & repository structure

- `backend/` — Express server entry (`server.js`), route definitions, controllers, and models.
- `frontend/` — Vite + React app. Key folders:
  - `src/pages/` — top-level pages (Home, Products, ProductDetail, Cart, Checkout, Confirmation)
  - `src/components/` — shared components (Header, ProductCard, DarkModeToggle)
  - `src/context/CartContext.jsx` — cart state provider

## Quick start (local development)

Prerequisites: Node.js (v16+), npm or yarn

1. Backend

```bash
cd backend
npm install
npm run start
```

2. Frontend

```bash
cd frontend
npm install
npm run dev
```

By default, Vite serves the frontend on `http://localhost:5173`. Confirm the backend base URL in `frontend/src/api.js` or set an environment variable such as `VITE_API_URL`.

## Environment & configuration

Typical environment variables:

- Backend
  - `PORT` — server port (default 3000)
  - `DATABASE_URL` / `MONGO_URI` — database connection string if using persistent storage
  - `NODE_ENV` — `development` / `production`

- Frontend
  - `VITE_API_URL` — base URL for the backend API used by `api.js`

Do not commit secrets to source control. Use `.env` files locally and CI secrets for deployments.

## API reference (high level)

These endpoints match the routes implemented under `backend/routes/`:

- `GET /api/products` — returns list of products
- `GET /api/products/:id` — returns product detail
- `POST /api/orders` — create a new order
- `GET /api/orders/:id` — get order details

Adjust prefixes if your server uses a different base path.

## Development notes

- UI state: `CartContext` centralizes cart operations and exposes helpers to add/remove/update items.
- Add new product fields by updating the backend model and the frontend product card/page.
- To add authentication or payment integration, add server-side endpoints and secure client calls accordingly.

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repository and create a feature branch.
2. Implement changes and add tests where applicable.
3. Open a pull request with a clear description of changes and any migration notes.

## License & contact

This repository is provided for demonstration purposes. Add a license file if you plan to publish or distribute it.

Author: Mohammed Abrar

---

Next steps I can take for you:

- Replace the Loom URL with a different one you provide.
- Add a short `CONTRIBUTING.md` and a `LICENSE` file.
- Add example `.env.sample` files for backend/frontend.

Tell me which you'd like me to do next.
