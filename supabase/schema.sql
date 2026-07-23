-- ============================================================================
-- Crust & Crumb — Supabase schema
-- Run this entire file once in the Supabase Dashboard: SQL Editor → New query
-- ============================================================================

-- Needed for gen_random_uuid()
create extension if not exists pgcrypto;

-- ----------------------------------------------------------------------------
-- Table: products
-- ----------------------------------------------------------------------------
create table if not exists products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  price numeric(10, 2) not null default 0,
  quantity integer not null default 0,
  category text,
  availability boolean not null default true,
  description text,
  images jsonb not null default '[]'::jsonb, -- [{ url, path }]
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_created_at_idx on products (created_at desc);
create index if not exists products_category_idx on products (category);

-- Keep updated_at current on every update.
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists products_set_updated_at on products;
create trigger products_set_updated_at
  before update on products
  for each row execute function set_updated_at();

alter table products enable row level security;

-- Anyone (including logged-out visitors) can read products.
drop policy if exists "Public can view products" on products;
create policy "Public can view products"
  on products for select
  using (true);

-- Only authenticated (admin) users can create, edit, or delete products.
drop policy if exists "Authenticated can insert products" on products;
create policy "Authenticated can insert products"
  on products for insert
  to authenticated
  with check (true);

drop policy if exists "Authenticated can update products" on products;
create policy "Authenticated can update products"
  on products for update
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated can delete products" on products;
create policy "Authenticated can delete products"
  on products for delete
  to authenticated
  using (true);

-- ----------------------------------------------------------------------------
-- Table: shop_settings (singleton row — shop info, location, contact details)
-- ----------------------------------------------------------------------------
create table if not exists shop_settings (
  id int primary key default 1,
  shop_name text not null default 'Crust & Crumb',
  address text not null default 'Boring Road, Patna, Bihar 800001, India',
  latitude double precision not null default 25.6127,
  longitude double precision not null default 85.1228,
  phone text not null default '+91 98765 43210',
  email text not null default 'hello@crustandcrumb.in',
  hours text not null default 'Tue – Sun · 8:00 AM – 9:00 PM',
  updated_at timestamptz not null default now(),
  constraint shop_settings_singleton check (id = 1)
);

drop trigger if exists shop_settings_set_updated_at on shop_settings;
create trigger shop_settings_set_updated_at
  before update on shop_settings
  for each row execute function set_updated_at();

-- Seed the single settings row with Patna as the default location.
-- Edit these values later from the admin dashboard, or directly here.
insert into shop_settings (id, shop_name, address, latitude, longitude, phone, email, hours)
values (
  1,
  'Crust & Crumb',
  'Boring Road, Patna, Bihar 800001, India',
  25.6127,
  85.1228,
  '+91 98765 43210',
  'hello@crustandcrumb.in',
  'Tue – Sun · 8:00 AM – 9:00 PM'
)
on conflict (id) do nothing;

alter table shop_settings enable row level security;

drop policy if exists "Public can view shop settings" on shop_settings;
create policy "Public can view shop settings"
  on shop_settings for select
  using (true);

drop policy if exists "Authenticated can update shop settings" on shop_settings;
create policy "Authenticated can update shop settings"
  on shop_settings for update
  to authenticated
  using (true)
  with check (true);

-- ----------------------------------------------------------------------------
-- Storage: product-images bucket
-- ----------------------------------------------------------------------------
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "Public can view product images" on storage.objects;
create policy "Public can view product images"
  on storage.objects for select
  using (bucket_id = 'product-images');

drop policy if exists "Authenticated can upload product images" on storage.objects;
create policy "Authenticated can upload product images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'product-images');

drop policy if exists "Authenticated can update product images" on storage.objects;
create policy "Authenticated can update product images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'product-images');

drop policy if exists "Authenticated can delete product images" on storage.objects;
create policy "Authenticated can delete product images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'product-images');

-- ----------------------------------------------------------------------------
-- Realtime: allow the products table to stream live changes to the storefront
-- ----------------------------------------------------------------------------
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and tablename = 'products'
  ) then
    alter publication supabase_realtime add table products;
  end if;
end $$;
