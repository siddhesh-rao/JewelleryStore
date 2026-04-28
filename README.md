# RaoJewellers Platform

Production-oriented full-stack jewellery shop application with a customer storefront, secure admin dashboard, inventory-aware bookings, QR-linked products, and analytics.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express.js
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt
- Uploads: Cloudinary-ready image pipeline
- Analytics: Recharts on the frontend, Mongo aggregation on the backend
- QR Codes: Generated dynamically with `qrcode`

## Project Structure

```text
.
|-- backend
|   |-- src
|   |   |-- config
|   |   |-- controllers
|   |   |-- middleware
|   |   |-- models
|   |   |-- routes
|   |   |-- services
|   |   |-- utils
|   |   `-- validators
|   |-- .env.example
|   `-- package.json
|-- frontend
|   |-- src
|   |   |-- components
|   |   |-- context
|   |   |-- lib
|   |   |-- pages
|   |   |-- routes
|   |   `-- utils
|   |-- .env.example
|   `-- package.json
|-- package.json
`-- README.md
```

## Core Features

- Luxury storefront landing page with featured products and category-driven browsing
- Catalogue filtering by category, price, search, and availability
- Product details page with product ID, QR code, price, stock summary, and booking form
- Admin authentication with JWT-protected routes
- Admin product CRUD with automatic product IDs and QR code generation
- Inventory-aware booking lifecycle: `Booked -> Sold -> Delivered -> Cancelled`
- Sales analytics with monthly revenue bars and yearly revenue trend lines
- Low-stock alerts and top-product insights on the admin dashboard

## Environment Setup

### Backend

Copy `backend/.env.example` to `backend/.env` and set:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_URL`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

The backend auto-seeds the first admin account from `ADMIN_EMAIL` and `ADMIN_PASSWORD` on startup.

### Frontend

Copy `frontend/.env.example` to `frontend/.env` if you want an explicit API base URL.

- `VITE_API_URL=http://localhost:5000/api`

If omitted during local development, Vite proxies `/api` requests to `http://localhost:5000`.

## Run Locally

Install dependencies from the repository root:

```bash
npm install
```

Start frontend and backend together:

```bash
npm run dev
```

Build the frontend:

```bash
npm run build
```

Start the backend in production mode:

```bash
npm run start
```

Seed demo catalogue products:

```bash
npm --workspace backend run seed:demo-products
```

## API Surface

### Auth

- `POST /api/auth/login`
- `GET /api/auth/me`

### Products

- `POST /api/products`
- `GET /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Bookings

- `POST /api/book`
- `GET /api/bookings`
- `PUT /api/bookings/:id`

### Analytics

- `GET /api/analytics/dashboard`
- `GET /api/analytics/monthly`
- `GET /api/analytics/yearly`

## Verification Completed

- Backend module import check passed
- Backend source syntax check passed
- Frontend production build passed

## Notes

- Product images fall back gracefully if Cloudinary is not configured, but production image uploads should use Cloudinary credentials.
- The backend serves `frontend/dist` automatically when `NODE_ENV=production`.
- For live production deployments, pair this app with a managed MongoDB cluster, Cloudinary, HTTPS termination, and a rotated `JWT_SECRET`.
