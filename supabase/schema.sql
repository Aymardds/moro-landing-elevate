-- Supabase SQL Schema for Moro Landing Blog
-- Run this in the Supabase SQL Editor at: https://supabase.com/dashboard/project/cqyewwijdkrxezjxxdgq/sql

-- Enable uuid extension
create extension if not exists "uuid-ossp";

-- Blog Posts Table
create table if not exists public.blog_posts (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text not null unique,
  content text not null default '',
  excerpt text not null default '',
  image text not null default '',
  published boolean not null default false,
  category text not null default 'Actualité',
  seo_title text not null default '',
  seo_description text not null default '',
  seo_keywords text not null default '',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security
alter table public.blog_posts enable row level security;

-- Allow anyone to read published posts
drop policy if exists "Anyone can read published posts" on public.blog_posts;
create policy "Anyone can read published posts"
  on public.blog_posts
  for select
  using (published = true);

-- Allow authenticated users to do everything
drop policy if exists "Authenticated users can manage all posts" on public.blog_posts;
create policy "Authenticated users can manage all posts"
  on public.blog_posts
  for all
  to authenticated
  using (true)
  with check (true);

-- Updated_at trigger
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language 'plpgsql';

create or replace trigger update_blog_posts_updated_at
  before update on public.blog_posts
  for each row execute procedure update_updated_at_column();

-- Contact Requests Table
create table if not exists public.contact_requests (
  id uuid default uuid_generate_v4() primary key,
  type text not null, -- 'Sponsor Caravane Moro', 'Partenariat Stratégique', etc.
  name text not null,
  email text not null,
  organization text not null,
  message text not null,
  status text not null default 'nouveau', -- 'nouveau', 'en cours', 'terminé'
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.contact_requests enable row level security;

-- Allow anyone to insert (make requests)
drop policy if exists "Anyone can submit contact requests" on public.contact_requests;
create policy "Anyone can submit contact requests"
  on public.contact_requests
  for insert
  with check (true);

-- Allow authenticated users to read and update
drop policy if exists "Authenticated users can manage contact requests" on public.contact_requests;
create policy "Authenticated users can manage contact requests"
  on public.contact_requests
  for all
  to authenticated
  using (true)
  with check (true);

-- Edufi Zones Table
create table if not exists public.edufi_zones (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  activity text not null,
  target text not null,
  imf text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.edufi_zones enable row level security;

-- Allow anyone to read zones
drop policy if exists "Anyone can read zones" on public.edufi_zones;
create policy "Anyone can read zones"
  on public.edufi_zones
  for select
  using (true);

-- Allow authenticated users to manage zones
drop policy if exists "Authenticated users can manage zones" on public.edufi_zones;
create policy "Authenticated users can manage zones"
  on public.edufi_zones
  for all
  to authenticated
  using (true)
  with check (true);

-- Trigger for updated_at
create or replace trigger update_edufi_zones_updated_at
  before update on public.edufi_zones
  for each row execute procedure update_updated_at_column();

-- Partners Table
create table if not exists public.partners (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  logo_url text not null,
  website_url text not null default '',
  height_class text not null default 'h-16',
  display_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.partners enable row level security;

-- Allow anyone to read active partners
drop policy if exists "Anyone can read active partners" on public.partners;
create policy "Anyone can read active partners"
  on public.partners
  for select
  using (is_active = true);

-- Allow authenticated users to manage partners
drop policy if exists "Authenticated users can manage partners" on public.partners;
create policy "Authenticated users can manage partners"
  on public.partners
  for all
  to authenticated
  using (true)
  with check (true);

-- Trigger for updated_at
create or replace trigger update_partners_updated_at
  before update on public.partners
  for each row execute procedure update_updated_at_column();

-- Seed default partners when table is empty
insert into public.partners (name, logo_url, height_class, display_order, is_active)
select v.name, v.logo_url, v.height_class, v.display_order, true
from (values
  ('Days for Girls', '/partners/days-for-girls.jpg', 'h-16', 1),
  ('MIPSE', '/partners/mipse.jpg', 'h-16', 2),
  ('ONG Jeunes Espoir', '/partners/ong-jeunes-espoir.jpg', 'h-16', 3),
  ('CDPAO', '/partners/cdpao.png', 'h-16', 4),
  ('AERSP', '/partners/aersp.jpg', 'h-16', 5),
  ('Impose', '/partners/impose.png', 'h-9', 6),
  ('Allo Finance - Cabinet d''expert-comptable', '/partners/logo-Allo-Finance-2.png', 'h-10', 7)
) as v(name, logo_url, height_class, display_order)
where not exists (select 1 from public.partners);
