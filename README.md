# Food Express — Frontend (Phase 1: Architecture & Core Infra)

Enterprise React 19 + Vite frontend for the Food Express DRF backend.

## What's built in this phase

- **Tooling**: Vite, Tailwind v4 (with custom design tokens for the exact
  brand palette you specified), path aliases (`@components`, `@redux`, etc.)
- **API layer**: Axios client with JWT attach, silent auto-refresh on 401
  (with request queueing for concurrent calls), normalized error handling
  (network / 401 / 404 / 500 / validation), one service module per domain
  under `src/api/services`
- **State**: Redux Toolkit store with redux-persist (auth + theme only —
  everything else refetches from the backend), slices for auth, cart,
  wishlist, products, categories, orders, addresses, payments, profile,
  notifications, ui
- **Routing**: full route table with lazy-loaded, code-split pages;
  animated route transitions (Framer Motion `AnimatePresence`); guards for
  protected (customer), guest (auth pages), and admin routes
- **Layouts**: `MainLayout` (navbar + footer), `AuthLayout` (split-screen
  branding panel), `AdminLayout` (collapsible sidebar)
- **Auth flow**: fully working Login, Register, Forgot Password, Reset
  Password pages with React Hook Form validation, loading/disabled button
  states, toast feedback
- **Design system primitives**: `Button` (ripple + hover/tap animation),
  `Input` (password visibility toggle, inline errors), `ProductCard`,
  skeleton loaders, `Navbar`/`Footer`, dark mode toggle wired to Tailwind
- **Home page**: hero, trust strip, category rail, featured/trending
  product rails — fully wired to Redux + your backend endpoints
- All other customer/admin pages are scaffolded and routed (`ComingSoon`
  placeholder) — ready to be filled in module by module next.

## Setup

```bash
npm install
cp .env.example .env.development   # already present — edit VITE_API_BASE_URL if needed
npm run dev
```

Backend is expected at `http://localhost:8000/api` with SimpleJWT endpoints
`/token/` and `/token/refresh/`. Change this in `.env.development`.

## Expected backend response shapes (adjust services if yours differ)

- `POST /token/` → `{ access, refresh }`
- `GET /auth/me/` → user object (`email`, `first_name`, `last_name`, `is_staff`, ...)
- Product/category/order list endpoints → either a raw array or DRF's
  paginated `{ count, results }` shape (both handled in the slices)

## Next phases

1. Product listing/detail, search, category, wishlist, cart pages
2. Checkout → address → payment → order success flow
3. Order history, detail, live tracking
4. Profile, settings, notifications
5. Admin dashboard, orders, customers, products, analytics/revenue (Recharts)

## Folder structure

```
src/
  api/            axios client + services/ (one file per domain)
  app, contexts    (reserved for phase 2+)
  assets/
  components/
    ui/            Button, Input — base design system
    common/         Navbar, Footer, ProductCard, skeletons, ErrorBoundary
    animations/     PageTransition
  constants/        apiEndpoints.js, routePaths.js
  features/         (per-domain grouping, reserved for phase 2+)
  hooks/
  layouts/          MainLayout, AuthLayout, AdminLayout
  pages/
    auth/ customer/ admin/ errors/
  redux/
    slices/         one slice per domain
    store.js
  routes/           AppRoutes, ProtectedRoute, GuestRoute, AdminRoute
  utils/            cn.js, tokenStorage.js
```
