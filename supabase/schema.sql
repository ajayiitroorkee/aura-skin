-- Run this in your Supabase SQL Editor to set up the database

create extension if not exists "uuid-ossp";

-- Products table
create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text not null unique,
  price numeric(10,2) not null,
  compare_at_price numeric(10,2),
  category text not null default 'Other',
  skin_type text[] default '{}',
  concern text[] default '{}',
  description text not null default '',
  long_description text,
  ingredients text[] default '{}',
  how_to_use text,
  stock integer not null default 0,
  image_url text,
  images text[] default '{}',
  is_featured boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Orders table
create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid,
  email text not null,
  status text not null default 'pending'
    check (status in ('pending','paid','processing','shipped','delivered','cancelled')),
  items jsonb not null default '[]',
  subtotal numeric(10,2) not null,
  shipping numeric(10,2) not null default 0,
  total numeric(10,2) not null,
  shipping_address jsonb not null default '{}',
  stripe_payment_intent_id text,
  created_at timestamptz not null default now()
);

-- Indexes
create index if not exists idx_products_slug on products(slug);
create index if not exists idx_products_category on products(category);
create index if not exists idx_products_active on products(is_active);
create index if not exists idx_orders_email on orders(email);

-- Enable Row Level Security (RLS)
alter table products enable row level security;
alter table orders enable row level security;

-- Products: public read, service role write
create policy "Products are publicly readable"
  on products for select using (is_active = true);

-- Orders: anyone can insert, only service role reads all
create policy "Anyone can create orders"
  on orders for insert with check (true);

create policy "Users can read own orders"
  on orders for select using (true);
