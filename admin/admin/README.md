
# Daraz Admin Frontend

This is the **second frontend** for the Daraz MERN project, built for admin operations.

## Pages

- `/login` — Admin sign-in (no signup)
- `/dashboard` — Overview: total products, total orders, product inventory (price + stock quantity), and products per category
- `/products` — List/search products + delete + inline add/edit form

## Backend APIs Used

- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/products`
- `GET /api/products/categories`
- `POST /api/products` (auth required)
- `PUT /api/products/:id` (auth required)
- `DELETE /api/products/:id` (auth required)
- `GET /api/orders/all` (auth required)

## Run

From repo root:

- Install: `npm run install:admin`
- Dev: `npm run admin`

Or run all (server + client + admin):

- `npm run dev:all`

## Environment Variables

- `VITE_API_URL` (optional) — defaults to `http://localhost:3000/api`
- `VITE_ADMIN_EMAILS` (optional) — comma-separated allowlist for admin login (frontend-only restriction)

Example `.env`:

```
VITE_API_URL=http://localhost:3000/api
VITE_ADMIN_EMAILS=admin@example.com
```
