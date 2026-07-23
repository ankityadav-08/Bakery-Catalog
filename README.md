# Crust & Crumb — Bakery Catalog

A premium, responsive bakery product catalog built with **React**, **Tailwind CSS**, **Framer Motion**, and **Supabase** (Auth, Database, Storage, Realtime). Prices are in **Indian Rupees (₹)**, and the shop location defaults to **Patna, Bihar** — fully editable from the admin dashboard.

---

## 1. Project Structure

```
src/
  supabase/client.js          Supabase client initialization
  context/                    Auth + Theme React contexts
  hooks/
    useProducts.js            Product CRUD + realtime subscription + image upload
    useSettings.js            Shop info & location (singleton row) + realtime subscription
  components/
    layout/                   Navbar, Footer, AdminLayout, ProtectedRoute
    home/                     Hero, AboutSection, ContactSection, MapEmbed
    products/                 ProductCard, ProductGrid, ProductModal, SearchBar,
                               CategoryFilter, ProductFormModal (admin)
    common/                   LoadingSpinner, EmptyState, ThemeToggle, StatCard, ConfirmDialog
  pages/
    Home.jsx                  Public storefront
    AdminLogin.jsx             Admin sign-in
    AdminDashboard.jsx         Admin stats overview
    AdminProducts.jsx          Admin product management table
    AdminSettings.jsx          Edit shop info + location (map + coordinates)
    NotFound.jsx
  data/categories.js           Edit this to change the category list
  utils/formatPrice.js         INR currency formatting
supabase/schema.sql            Run this once in the Supabase SQL Editor
vercel.json                    SPA rewrite config for Vercel
```

---

## 2. Supabase Setup

### 2.1 Create a project
1. Go to [supabase.com](https://supabase.com) → **New project**. Pick a name, database password, and region (choose one close to Patna/India, e.g. `ap-south-1`, for the lowest latency).
2. Wait for the project to finish provisioning (~2 minutes).

### 2.2 Run the database schema
1. In the Supabase Dashboard, go to **SQL Editor → New query**.
2. Open `supabase/schema.sql` from this project, copy the entire contents, paste into the editor, and click **Run**.

This single script creates everything you need:
- `products` table — with public read access, admin-only write access (Row Level Security)
- `shop_settings` table — a single row holding shop name, address, **latitude/longitude (defaulted to Patna)**, phone, email, and hours
- The `product-images` Storage bucket, set to public read / admin-only write
- Realtime enabled on `products` so the storefront updates instantly when admins make changes

You can re-run this script safely — it uses `if not exists` / `on conflict do nothing` throughout.

### 2.3 Create your admin user
1. Go to **Authentication → Users → Add user → Create new user**.
2. Enter the email + password you'll use to log in at `/admin/login`. There is no public sign-up — admins are created manually here.
3. Under **Authentication → Providers**, make sure **Email** is enabled (it is by default).

### 2.4 Get your API keys
1. Go to **Project Settings → Data API**. Copy the **Project URL**.
2. Go to **Project Settings → API Keys**. Copy the **anon / public** key (not the `service_role` key — never expose that in a frontend app).

---

## 3. Local Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_public_key
```

Then run:

```bash
npm run dev
```

Visit `http://localhost:5173`. Go to `/admin/login` and sign in with the admin user from step 2.3.

---

## 4. The Location Feature (Patna by default)

- On first load, the storefront's "Visit" section and embedded map show **Patna** — this comes from the default row inserted by `supabase/schema.sql` (`latitude: 25.6127, longitude: 85.1228, address: 'Boring Road, Patna, Bihar 800001, India'`).
- To change it, log into the admin dashboard and go to **Shop & Location** in the sidebar. You can:
  - Edit the address, latitude, and longitude directly, or
  - Click **"Use My Current Location"** to auto-fill coordinates from your browser's geolocation (useful if you're standing in the shop).
  - A live map preview updates as you type, so you can confirm the pin is correct before saving.
- Changes save to the `shop_settings` table and propagate to the public site in real time — no redeploy needed.

For a more precise, pin-accurate embed (rather than the default keyless `maps.google.com` embed), get a URL from the [Google Maps Embed API](https://developers.google.com/maps/documentation/embed/get-started) and set `VITE_GOOGLE_MAPS_EMBED_URL` in `.env`.

---

## 5. Configuring Other Shop Details

- **Categories:** edit `CATEGORIES` in `src/data/categories.js` (defaults: Breads, Cakes, Pastries, Cookies, Cupcakes, Donuts, Beverages, Savouries).
- **Currency:** prices are formatted in INR via `src/utils/formatPrice.js`. To change currency, edit the `Intl.NumberFormat` call there.
- **Colors/fonts:** edit `tailwind.config.js` (`colors`, `fontFamily`) — fonts load via Google Fonts in `index.html`.
- **Shop name, phone, email, hours:** all editable live from **Admin → Shop & Location** — no code changes needed.

---

## 6. Deploying to Vercel

1. Push this project to a GitHub repository.
2. Import it into [Vercel](https://vercel.com/new) — it auto-detects Vite.
3. Under **Environment Variables**, add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (and `VITE_GOOGLE_MAPS_EMBED_URL` if used).
4. Deploy. `vercel.json` is included so client-side routes (like `/admin/dashboard`) work correctly on refresh.
5. In Supabase, go to **Authentication → URL Configuration** and add your Vercel domain (e.g. `https://your-app.vercel.app`) to the **Site URL** / **Redirect URLs** so auth works correctly in production.

Build and preview locally at any time:
```bash
npm run build
npm run preview
```

---

## 7. Admin Workflow

- `/admin/login` — sign in with the email/password created in Supabase Authentication.
- `/admin/dashboard` — total products, in-stock/out-of-stock counts, inventory value, recently added items.
- `/admin/products` — search, add, edit, delete products, with multi-image upload to Supabase Storage.
- `/admin/settings` — edit shop name, address, coordinates (map preview live), phone, email, hours.

All storefront data updates in real time via Supabase Realtime — changes made in the admin dashboard appear on the public site immediately.

---

## 8. Tech Stack

- React 18 + Vite
- React Router v6
- Tailwind CSS
- Framer Motion
- React Icons
- react-hot-toast (notifications)
- Supabase (Postgres, Auth, Storage, Realtime)
