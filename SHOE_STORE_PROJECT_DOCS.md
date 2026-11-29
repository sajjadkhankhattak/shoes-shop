# E-Commerce Shoe Store: MERN Project Documentation

> Give this entire file to the AI developer. Work through the sections in order.
> Design source: Figma Make, "E-Commerce Shoe Store Website"
> https://www.figma.com/make/WaUETD4dTQyOZtbG9SOfJL/E-Commerce-Shoe-Store-Website

---

## 0. READ FIRST: Rules for the AI

These rules override anything else in this document if there is a conflict.

1. **Do not redesign.** The Figma Make design is the single source of truth for layout, colors, spacing, typography and imagery.
2. **Reuse, don't recreate.**
   - Before writing any component, check whether it already exists in the exported Figma Make code (or already exists in `/client/src/components`).
   - If it exists, **import it**. Do not rewrite it, rename it, or restyle it.
   - Only modify an existing component when needed to connect it to real data (props, API calls, handlers). Keep its markup and look intact.
3. **Use Bootstrap** (`react-bootstrap` + `bootstrap` v5) for layout, grid, forms, buttons, modals, navbar, cards, badges, toasts, etc.
   - Figma Make exports often use Tailwind/shadcn classes. Where this happens, keep the same visual result but express it with Bootstrap components/utilities. Do **not** ship both Bootstrap and Tailwind.
   - Anything Bootstrap can't do goes in a small CSS file next to the component (e.g. `ProductCard.module.css`). Never use inline styles except for truly dynamic values.
   - Put brand colors and spacing in Bootstrap Sass variables or CSS custom properties in one place (`client/src/styles/theme.scss`).
4. **Clean, maintainable code is a requirement, not a nice-to-have.** See Section 9.
5. **Build in the phases from Section 11.** Finish and verify a phase before starting the next. Ask me when something is ambiguous instead of guessing.
6. **Verify the component list against Figma.** Section 5 is an assumed inventory of a typical shoe store. First compare it with the actual Figma screens and tell me about differences (extra pages, missing sections) before building. Update Section 5 accordingly.

---

## 1. Project Overview

An online shoe store where customers can browse, search, filter, view product details, manage a cart and wishlist, check out, and track orders. Admins manage products, inventory and orders.

**Stack:** MongoDB, Express, React, Node.js (MERN) + Bootstrap 5

**Users**
| Role | Can do |
|---|---|
| Guest | Browse, search, filter, view product, use a local cart |
| Customer | Everything above + account, wishlist, checkout, order history, reviews |
| Admin | Dashboard, manage products/categories/orders/users |

---

## 2. Tech Stack

| Layer | Choice |
|---|---|
| Frontend | React 18 + Vite, React Router v6 |
| UI | Bootstrap 5 + react-bootstrap, Sass |
| State | React Context + `useReducer` for cart/auth (Redux Toolkit only if complexity demands) |
| Server state | Axios + TanStack Query (React Query) |
| Forms | React Hook Form + Yup/Zod |
| Backend | Node.js 20, Express 4 |
| Database | MongoDB + Mongoose |
| Auth | JWT (access token in memory, refresh token in httpOnly cookie), bcrypt |
| Validation | Zod or Joi on the server |
| Payments | Stripe (test mode) |
| Images | Cloudinary (upload via backend) |
| Testing | Vitest + React Testing Library (client), Jest + Supertest (server) |
| Quality | ESLint, Prettier, Husky + lint-staged |

---

## 3. Functional Requirements

### 3.1 Storefront
- **FR-1** Home page: hero, featured/new arrivals, categories, promo banner, newsletter signup.
- **FR-2** Product listing with pagination (or "load more").
- **FR-3** Filters: category (men/women/kids), brand, size, color, price range, rating. Sort: newest, price asc/desc, popularity.
- **FR-4** Search with debounced input and suggestions.
- **FR-5** Product detail: image gallery, size/color selector, stock status, description, reviews, related products, add to cart, add to wishlist.
- **FR-6** Cart: add/update quantity/remove, per-line price, subtotal, persists for guests (localStorage) and merges into the account cart on login.
- **FR-7** Wishlist for logged-in users.
- **FR-8** Checkout: shipping address, shipping method, payment (Stripe), order summary, confirmation page.
- **FR-9** Order history and order detail with status tracking.
- **FR-10** Reviews and ratings (only for customers who purchased the product).

### 3.2 Accounts
- **FR-11** Register, login, logout, refresh session.
- **FR-12** Forgot/reset password by email.
- **FR-13** Profile: edit details, manage saved addresses, change password.

### 3.3 Admin
- **FR-14** Dashboard: sales, orders count, low stock.
- **FR-15** Product CRUD with multi-image upload and variants (size/color/stock).
- **FR-16** Category/brand management.
- **FR-17** Order management: view, update status (pending, paid, shipped, delivered, cancelled).
- **FR-18** User list and role management.

### 3.4 Static pages
About, Contact (form), FAQ, Shipping & Returns, Privacy, Terms, 404.

---

## 4. Non-Functional Requirements
- Responsive: mobile-first, tested at 360px, 768px, 1200px.
- Accessible: semantic HTML, labels, alt text, keyboard navigation, WCAG AA contrast.
- Performance: lazy-load routes and images, code splitting, Lighthouse performance 85+.
- Security: password hashing, rate limiting, Helmet, CORS allow-list, input validation and sanitization, no secrets in the repo, NoSQL-injection protection.
- SEO basics: page titles, meta descriptions, clean URLs (`react-helmet-async`).
- Every API response uses one consistent shape (Section 8).

---

## 5. Component Inventory

> **Assumed.** Verify against Figma and the exported code. Mark each item `EXISTS` (import it) or `NEW` (build it) before coding.

### 5.1 Layout
`Navbar`, `Footer`, `MainLayout`, `AdminLayout`, `ScrollToTop`

### 5.2 Common / reusable
`Button`, `Loader`/`Spinner`, `ErrorMessage`, `EmptyState`, `Pagination`, `SearchBar`, `RatingStars`, `QuantitySelector`, `ConfirmModal`, `Breadcrumbs`, `ToastProvider`, `ProtectedRoute`, `AdminRoute`

### 5.3 Home
`HeroBanner`, `CategoryGrid`, `FeaturedProducts`, `NewArrivals`, `PromoBanner`, `BrandStrip`, `Testimonials`, `NewsletterForm`

### 5.4 Products
`ProductCard`, `ProductGrid`, `FilterSidebar` (with `PriceRangeFilter`, `SizeFilter`, `ColorFilter`, `BrandFilter`), `SortDropdown`, `ProductGallery`, `SizeSelector`, `ColorSelector`, `ProductInfo`, `ReviewList`, `ReviewForm`, `RelatedProducts`

### 5.5 Cart & Checkout
`CartDrawer` (mini cart), `CartItem`, `CartSummary`, `CheckoutSteps`, `AddressForm`, `ShippingMethod`, `PaymentForm`, `OrderSummary`

### 5.6 Account
`LoginForm`, `RegisterForm`, `ForgotPasswordForm`, `ProfileForm`, `AddressList`, `OrderList`, `OrderDetail`, `WishlistGrid`

### 5.7 Admin
`StatCard`, `SalesChart`, `DataTable`, `ProductForm`, `ImageUploader`, `OrderStatusSelect`

### 5.8 Pages (`/client/src/pages`)
`HomePage`, `ShopPage`, `ProductDetailPage`, `CartPage`, `CheckoutPage`, `OrderSuccessPage`, `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `ResetPasswordPage`, `ProfilePage`, `OrdersPage`, `OrderDetailPage`, `WishlistPage`, `AboutPage`, `ContactPage`, `FaqPage`, `NotFoundPage`, and admin pages: `DashboardPage`, `AdminProductsPage`, `AdminProductEditPage`, `AdminOrdersPage`, `AdminUsersPage`

---

## 6. Folder Structure

```
shoe-store/
├── client/
│   ├── public/
│   └── src/
│       ├── assets/              # images, fonts, icons
│       ├── components/
│       │   ├── common/
│       │   ├── layout/
│       │   ├── home/
│       │   ├── products/
│       │   ├── cart/
│       │   ├── checkout/
│       │   ├── account/
│       │   └── admin/
│       │       └── ComponentName/
│       │           ├── ComponentName.jsx
│       │           ├── ComponentName.module.css   (only if needed)
│       │           └── index.js                    (re-export)
│       ├── pages/
│       ├── hooks/               # useDebounce, useCart, useAuth...
│       ├── context/             # AuthContext, CartContext
│       ├── services/            # axios instance + one file per resource
│       ├── utils/               # formatPrice, validators
│       ├── constants/           # routes, enums, config
│       ├── routes/              # AppRouter, guards
│       ├── styles/              # theme.scss, global.scss
│       ├── App.jsx
│       └── main.jsx
├── server/
│   └── src/
│       ├── config/              # db, env, cloudinary, stripe
│       ├── models/
│       ├── controllers/         # request/response only
│       ├── services/            # business logic
│       ├── routes/
│       ├── middleware/          # auth, role, validate, error, rateLimit
│       ├── validators/
│       ├── utils/               # ApiError, asyncHandler, apiResponse
│       ├── seed/                # sample data script
│       ├── app.js
│       └── server.js
├── .env.example
├── .gitignore
└── README.md
```

---

## 7. Data Models (Mongoose)

**User**: `name, email (unique), password (hashed, select:false), role (customer|admin), addresses[], wishlist[ProductId], createdAt`

**Product**: `name, slug (unique), description, brand, category (ref), gender, price, discountPrice, images[{url, publicId}], variants[{size, color, stock, sku}], rating, numReviews, isFeatured, isActive, createdAt`

**Category**: `name, slug, image`

**Review**: `user, product, rating (1-5), comment, createdAt` (unique on user+product)

**Cart**: `user, items[{product, size, color, quantity, priceSnapshot}]`

**Order**: `user, items[{product, name, image, size, color, quantity, price}], shippingAddress, shippingMethod, paymentResult{id, status}, itemsPrice, shippingPrice, taxPrice, totalPrice, status, paidAt, deliveredAt, createdAt`

Add indexes on `Product.slug`, `Product.category`, `Product.price`, and a text index on `name`/`brand`.

---

## 8. API Specification

Base URL: `/api/v1`

**Response shape (always)**
```json
{ "success": true, "data": {}, "message": "optional" }
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "...", "details": [] } }
```

| Area | Method & Path | Access |
|---|---|---|
| Auth | `POST /auth/register`, `/auth/login`, `/auth/logout`, `/auth/refresh`, `/auth/forgot-password`, `/auth/reset-password/:token` | Public |
| Users | `GET/PUT /users/me`, `PUT /users/me/password`, `POST/DELETE /users/me/addresses` | Customer |
| Products | `GET /products` (query: `page, limit, q, category, brand, size, color, minPrice, maxPrice, sort`), `GET /products/:slug`, `GET /products/featured` | Public |
| Products (admin) | `POST /products`, `PUT /products/:id`, `DELETE /products/:id`, `POST /products/:id/images` | Admin |
| Categories | `GET /categories`; `POST/PUT/DELETE` admin only | Mixed |
| Reviews | `GET /products/:id/reviews`, `POST /products/:id/reviews` | Public / Customer |
| Cart | `GET /cart`, `POST /cart/items`, `PUT /cart/items/:itemId`, `DELETE /cart/items/:itemId`, `POST /cart/merge` | Customer |
| Wishlist | `GET /wishlist`, `POST /wishlist/:productId`, `DELETE /wishlist/:productId` | Customer |
| Orders | `POST /orders`, `GET /orders/mine`, `GET /orders/:id` | Customer |
| Payments | `POST /payments/create-intent`, `POST /payments/webhook` | Customer / Stripe |
| Admin | `GET /admin/stats`, `GET /admin/orders`, `PUT /admin/orders/:id/status`, `GET /admin/users`, `PUT /admin/users/:id/role` | Admin |
| Contact | `POST /contact` | Public |

---

## 9. Code Quality Standards (Maintainability)

**React**
- Functional components + hooks only. One component per file, `PascalCase` file names.
- Components stay small (aim for under 150 lines). Split by responsibility.
- Presentational components receive data via props; data fetching lives in pages or custom hooks.
- Extract repeated logic into custom hooks. Never duplicate JSX blocks, make a component.
- Define PropTypes (or TypeScript types if I choose TS) for every component.
- No API calls inside components directly. Always go through `services/`.
- No magic strings or numbers. Use `constants/`.
- Every list render has a stable `key`. Every async view handles loading, error and empty states.
- Use an `index.js` per component folder for clean imports.
- Use absolute imports via the `@/` alias.

**Node/Express**
- Strict layering: `route → controller → service → model`. Controllers contain no business logic.
- One centralized error handler. Use `asyncHandler` and a custom `ApiError`. No try/catch noise in controllers.
- Validate every request body/query with a validator middleware.
- All config comes from `process.env` through a single `config/env.js` that fails fast if variables are missing.
- Never trust client prices. Recalculate order totals on the server.

**General**
- Naming: `camelCase` variables/functions, `PascalCase` components/models, `UPPER_SNAKE_CASE` constants.
- Comment the "why", not the "what". JSDoc on shared utilities and services.
- No dead code, no `console.log` left in commits.
- Conventional commits (`feat:`, `fix:`, `refactor:`, `docs:`), small focused commits.
- ESLint + Prettier must pass with zero warnings.
- README must explain setup, scripts, env vars, folder structure, and how to add a new component/endpoint.

---

## 10. Constraints

1. Do not change the Figma design. Reuse existing components.
2. Bootstrap 5 is the only CSS framework.
3. No new dependency without a one-line justification.
4. No secrets in code. Provide `.env.example` only.
5. Stripe in **test mode** only.
6. Prices are stored in the smallest currency unit or as `Number` with 2-decimal rounding. Pick one approach and use it everywhere.
7. All passwords hashed (bcrypt, 10+ rounds). Never return password fields.
8. Server must work with a local MongoDB or MongoDB Atlas using only `MONGO_URI`.
9. Ask before making architecture changes not listed here.

---

## 11. Phased Plan

**Phase 0: Audit & Setup**
- Compare the Figma design with Section 5. List `EXISTS` / `NEW` for each component and report back.
- Initialize the monorepo, Vite client, Express server, ESLint/Prettier/Husky, Bootstrap + Sass theme, folder structure, `.env.example`.
- ✅ Done when: both apps run, lint passes, theme variables match Figma.

**Phase 1: Static UI**
- Import existing components, build only the missing ones, and assemble all pages with mock data, routing and layouts. Fully responsive.
- ✅ Done when: every page matches Figma at all 3 breakpoints.

**Phase 2: Backend Core**
- DB connection, models, error handling, auth (register/login/refresh/logout), role middleware, seed script.
- ✅ Done when: auth endpoints tested; seed loads 30+ shoes.

**Phase 3: Catalog**
- Product/category APIs with filters, search, sort, pagination. Connect Home, Shop and Product pages to real data through `services/` and React Query.
- ✅ Done when: filters and search work end to end.

**Phase 4: Cart, Wishlist, Auth UI**
- CartContext (guest local, merged on login), wishlist, login/register/forgot flows, protected routes.

**Phase 5: Checkout & Orders**
- Address, shipping, Stripe payment intent, webhook, order creation (server-side totals), order history and detail pages, stock decrement.

**Phase 6: Reviews & Profile**
- Review rules (purchased only), profile and addresses.

**Phase 7: Admin**
- Dashboard, product CRUD with Cloudinary upload, order status, users.

**Phase 8: Hardening**
- Tests (critical paths: auth, cart, order total, checkout), accessibility pass, performance pass, security pass, error pages, SEO tags.

**Phase 9: Deploy**
- Client on Vercel/Netlify, server on Render/Railway, DB on Atlas. Environment configs, CORS, final README.

At the end of each phase, report: what was built, which components were reused vs. newly created, and anything that deviates from Figma.

---

## 12. Key User Flows

**Browse → Buy (guest to customer)**
```
Home → Shop (filter/search) → Product Detail → pick size/color → Add to Cart
→ Cart → Checkout → (not logged in? Login/Register, cart merges)
→ Address → Shipping → Payment → Order Success → Order History
```

**Auth**
```
Register → (auto-login) → Home
Login → access token in memory + refresh cookie → Protected pages
Token expired → silent refresh → retry request; refresh fails → redirect to Login
Forgot password → email link → Reset → Login
```

**Checkout (server side)**
```
Client sends cart item IDs + address → server recomputes prices from DB
→ checks stock → creates Order (pending) → creates Stripe PaymentIntent
→ client confirms payment → webhook marks Order paid + decrements stock
→ client shows success page
```

**Admin**
```
Admin login → Dashboard → Products (add/edit/upload images) / Orders (update status) / Users
```

---

## 13. Environment Variables (`.env.example`)

```
# server
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGO_URI=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
JWT_ACCESS_EXPIRES=15m
JWT_REFRESH_EXPIRES=7d
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
SMTP_HOST=
SMTP_USER=
SMTP_PASS=

# client
VITE_API_URL=http://localhost:5000/api/v1
VITE_STRIPE_PUBLIC_KEY=
```

---

## 14. Definition of Done (per feature)
- [ ] Matches the Figma design (no redesign), uses Bootstrap
- [ ] Existing components imported, not recreated
- [ ] Loading, error and empty states handled
- [ ] Responsive on mobile, tablet and desktop
- [ ] API validated and errors handled
- [ ] Lint and tests pass
- [ ] No duplicated code, no unused code
- [ ] README updated if setup or structure changed

---

## 15. Starter Prompt (paste this to the AI along with this file)

> You are a senior MERN developer. Read the attached documentation completely. Do **not** write code yet. First, do Phase 0: open the Figma Make design and the exported code, list every page and component you find, mark each as EXISTS or NEW, and tell me any differences from Section 5. Then wait for my approval before starting Phase 1. Follow the rules in Section 0 strictly: reuse existing components, don't redesign, use Bootstrap, keep the code clean.
