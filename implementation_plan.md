# Sabah-Inspired E-Commerce Website — Implementation Plan

A full-featured e-commerce storefront built with **Next.js 15 (App Router)**, **Sanity CMS** for product management, **Tailwind CSS v4** for styling, and deployed to **Vercel**. The design draws from **Sabah, Malaysian Borneo** — warm earth tones, tropical greens, woven textile patterns, and nature-inspired imagery.

## User Review Required

> [!IMPORTANT]
> **CMS choice: Sanity over Payload CMS.** Sanity offers a generous free tier, a hosted Studio, real-time content collaboration, and GROQ for flexible queries. It has first-class Next.js integration via `next-sanity`. Payload CMS would require a self-hosted database (MongoDB/Postgres) which adds deployment complexity. Unless you have a strong preference for Payload, I recommend Sanity.

> [!IMPORTANT]
> **Payment integration.** The checkout page will include a **Stripe stub** (UI + placeholder integration point). Actual Stripe keys and live payment processing can be wired up later. This keeps the project functional without requiring API keys during development.

> [!IMPORTANT]
> **Authentication.** User login/registration will use **NextAuth.js (Auth.js v5)** with credentials provider for simplicity. This can be extended later with Google/GitHub OAuth providers.

---

## Proposed Changes

### 1. Project Initialization

#### [NEW] Next.js project scaffold
- Initialize with `npx create-next-app@latest` (App Router, TypeScript, Tailwind CSS, ESLint)
- Install dependencies: `next-sanity`, `@sanity/image-url`, `@sanity/vision`, `sanity`, `next-auth`, `zustand` (cart state), `lucide-react` (icons), `stripe` (stub)

---

### 2. Sanity CMS Studio & Schemas

#### [NEW] `sanity.config.ts` — Sanity Studio configuration
- Embedded Sanity Studio at `/studio` route inside Next.js

#### [NEW] `sanity/schemas/product.ts`
- Fields: `name`, `slug`, `price`, `compareAtPrice`, `description`, `images[]`, `category` (ref), `tags[]`, `inStock`, `featured`

#### [NEW] `sanity/schemas/category.ts`
- Fields: `name`, `slug`, `description`, `image`

#### [NEW] `sanity/schemas/order.ts`
- Fields: `orderNumber`, `customer`, `items[]`, `total`, `status`, `createdAt`

#### [NEW] `sanity/schemas/siteSettings.ts`
- Fields: `siteName`, `logo`, `heroImage`, `heroTitle`, `heroSubtitle`, `aboutContent`

#### [NEW] `sanity/lib/client.ts` — Sanity client + image builder helpers

---

### 3. Design System (Sabah-Inspired Tailwind Theme)

#### [NEW] `tailwind.config.ts`
Extended Tailwind theme with:
- **Colors**: warm sand (`#F5E6D3`), deep jungle green (`#1B4332`), batik blue (`#2D6A8F`), terracotta (`#C75B39`), gold accent (`#D4A853`), charcoal (`#2C2C2C`)
- **Fonts**: `Outfit` (headings), `Inter` (body) via Google Fonts
- **Gradients & shadows**: tropical-inspired gradient utilities

#### [NEW] `app/globals.css`
- CSS custom properties, base layer resets, component layer for shared styles
- Sabah textile-inspired decorative patterns (CSS background patterns)

---

### 4. Layout & Shared Components

#### [NEW] `app/layout.tsx` — Root layout
- Google Fonts (Outfit, Inter), metadata, providers (cart, auth session)

#### [NEW] `components/layout/Header.tsx`
- Logo, navigation links, search bar, cart icon with badge, user menu
- Sticky header with blur backdrop on scroll
- Mobile hamburger menu with slide-in drawer

#### [NEW] `components/layout/Footer.tsx`
- Site links, newsletter signup, social icons, copyright

#### [NEW] `components/layout/MobileNav.tsx`
- Full-screen slide-in navigation for mobile

#### [NEW] `components/ui/` — Reusable primitives
- `Button.tsx`, `Input.tsx`, `Badge.tsx`, `Card.tsx`, `Modal.tsx`, `SearchBar.tsx`, `ProductCard.tsx`, `Skeleton.tsx`

---

### 5. Pages

#### [NEW] `app/page.tsx` — **Homepage**
- Hero section (full-width image with overlay text, CTA button)
- Featured categories row
- Featured products grid (from Sanity)
- "Story of Sabah" section with parallax
- Newsletter signup

#### [NEW] `app/products/page.tsx` — **Product Catalog**
- Product grid with responsive columns
- Category filter sidebar (collapsible on mobile)
- Search bar integration (query param based)
- Sort by (price, name, newest)
- Pagination or infinite scroll

#### [NEW] `app/products/[slug]/page.tsx` — **Product Detail**
- Image gallery with thumbnails
- Product info, price, add-to-cart button
- Related products section

#### [NEW] `app/cart/page.tsx` — **Cart**
- Cart items list with quantity controls
- Remove item, subtotal, total
- Proceed to checkout CTA
- Empty cart state

#### [NEW] `app/checkout/page.tsx` — **Checkout**
- Shipping details form
- Order summary sidebar
- Payment section (Stripe stub)
- Place order button

#### [NEW] `app/login/page.tsx` — **Login**
- Email/password form, link to registration
- Sabah-themed split layout

#### [NEW] `app/register/page.tsx` — **Registration**
- Full name, email, password, confirm password
- Link to login

#### [NEW] `app/account/page.tsx` — **Account Profile**
- User info display
- Navigation tabs (Profile, Orders, Settings)

#### [NEW] `app/account/orders/page.tsx` — **Order History**
- List of past orders with status badges
- Order detail expandable/modal

#### [NEW] `app/account/settings/page.tsx` — **Settings**
- Update name, email, password
- Notification preferences toggle

#### [NEW] `app/about/page.tsx` — **About Us**
- Sabah story, mission, team section
- Beautiful imagery and typography

---

### 6. State Management & Utilities

#### [NEW] `store/cart.ts` — Zustand cart store
- `addItem`, `removeItem`, `updateQuantity`, `clearCart`, `cartTotal`
- Persisted to `localStorage`

#### [NEW] `lib/auth.ts` — NextAuth configuration
- Credentials provider with demo users
- Session handling

#### [NEW] `app/api/auth/[...nextauth]/route.ts` — NextAuth API route

---

### 7. Seed Data

#### [NEW] `sanity/seed.ts` — Script to populate Sanity with sample products & categories
- 8-12 sample products (Sabah-themed: handicrafts, textiles, food, nature tours)
- 4-5 categories

---

## Verification Plan

### Automated Tests
1. **Build verification**: `npm run build` — must complete without errors
2. **Lint check**: `npm run lint` — must pass
3. **Dev server smoke test**: `npm run dev` then browser check of all pages

### Browser Verification
Using the browser tool to verify:
1. Homepage loads with hero, products, categories
2. Product catalog displays grid with working search
3. Cart operations (add/remove/update quantity)
4. Page navigation works for all routes
5. Mobile responsive layout (resize browser)
6. Login/Register forms render correctly

### Manual Verification (by user)
1. **Sanity Studio**: Navigate to `/studio` and verify you can add/edit products
2. **Vercel deployment**: Push to GitHub and deploy via Vercel dashboard
3. **Mobile testing**: Open on a phone to verify touch interactions
