# Casa Urbana App

Casa Urbana App is an ecommerce-style web application built with Next.js for showcasing products, browsing a catalog, and managing content from an admin panel.

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS
- Supabase (database + auth)

## Prerequisites

Make sure you have installed:

- Node.js 20+
- pnpm

## Environment Variables

Create a `.env.local` file in the project root with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000/auth/callback
```

`NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` is optional but recommended for local admin signup/login redirect behavior.

## Database Migration (Product Positioning)

To enable manual product ordering in the admin panel, run this SQL migration in Supabase:

- `supabase/migrations/20260512123000_add_display_order_to_products.sql`

It adds a `display_order` column and initializes it for existing products.

## How to Run

1. Install dependencies:

```bash
pnpm install
```

2. Start development server:

```bash
pnpm dev
```

3. Open in your browser:

```text
http://localhost:3000
```

## Build for Production

```bash
pnpm build
pnpm start
```

## Useful Scripts

- `pnpm dev`: run local development server
- `pnpm build`: create production build
- `pnpm start`: start production server
- `pnpm lint`: run ESLint

## How It Works

- Public site (`/`) shows the homepage sections (hero, featured products, categories, WhatsApp CTA).
- Catalog (`/catalogo`) loads categories and products from Supabase and supports filtering/search.
- Product detail pages live at `/producto/[slug]`.
- Admin login is available at `/admin/login`.
- Admin area (`/admin`) is protected by middleware and only allows users with `user_metadata.is_admin = true`.

## Project Structure (high level)

- `app/`: routes and page layouts
- `components/`: UI and feature components
- `lib/supabase/`: Supabase client helpers (browser, server, middleware)
- `middleware.ts`: session refresh and admin route protection

## Notes

- This app depends on Supabase tables and data (for example `categories` and products).
- If pages load but show no products, verify your Supabase data is present. 
