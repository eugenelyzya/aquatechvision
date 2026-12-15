-- Run this file in Supabase: SQL Editor -> New query -> Run.
create extension if not exists "pgcrypto";

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_en text,
  description text default '',
  description_en text default '',
  price numeric(12,2),
  currency text not null default 'EUR',
  in_stock boolean not null default true,
  category text not null default 'Other',
  image_url text not null,
  technical_data_sheet_url text,
  technical_notice_url text,
  product_parts_url text,
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists products_category_idx on public.products(category);
create index if not exists products_featured_idx on public.products(featured);

alter table public.products enable row level security;
create policy "Public can view products" on public.products for select using (true);
create policy "Authenticated users manage products" on public.products for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true)
on conflict (id) do update set public = true;
create policy "Public can view product images" on storage.objects for select using (bucket_id = 'product-images');
create policy "Authenticated users manage product images" on storage.objects for all to authenticated using (bucket_id = 'product-images') with check (bucket_id = 'product-images');
