-- ============================================================
-- Claworld Shop — Core Tables Migration v001
-- Run this in: Supabase Dashboard → SQL Editor
-- ============================================================

-- 1. products
create table if not exists public.products (
  id               uuid primary key default gen_random_uuid(),
  name             text not null,
  slug             text unique not null,
  type             text not null,
  short_desc       text,
  full_desc        text,
  price            numeric,
  currency         text default 'USD',
  is_new           boolean default false,
  is_hot           boolean default false,
  is_limited       boolean default false,
  style_tags       text[] default '{}',
  scene_tags       text[] default '{}',
  cover_image      text,
  gallery_images   text[] default '{}',
  preview_video    text,
  included_content text[] default '{}',
  compatibility_desc text,
  usage_desc       text,
  copyright_desc   text,
  status           text default 'draft',
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- 2. hero_configs
create table if not exists public.hero_configs (
  id               uuid primary key default gen_random_uuid(),
  title            text,
  subtitle         text,
  background_image text,
  target_link      text,
  cta_primary      text,
  cta_secondary    text,
  secondary_link   text,
  status           text default 'inactive',
  sort_order       int default 0,
  created_at       timestamptz default now(),
  updated_at       timestamptz default now()
);

-- 3. user_assets
create table if not exists public.user_assets (
  id           uuid primary key default gen_random_uuid(),
  user_id      text,
  asset_type   text,
  source_type  text,
  source_id    text,
  title        text,
  cover_image  text,
  status       text default 'ready',
  download_url text,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now()
);

-- ============================================================
-- Row Level Security (minimal — public read + insert)
-- ============================================================

alter table public.products    enable row level security;
alter table public.hero_configs enable row level security;
alter table public.user_assets  enable row level security;

-- products
create policy "products_select" on public.products for select using (true);
create policy "products_insert" on public.products for insert with check (true);
create policy "products_update" on public.products for update using (true);

-- hero_configs
create policy "heroes_select" on public.hero_configs for select using (true);
create policy "heroes_insert" on public.hero_configs for insert with check (true);
create policy "heroes_update" on public.hero_configs for update using (true);

-- user_assets
create policy "assets_select" on public.user_assets for select using (true);
create policy "assets_insert" on public.user_assets for insert with check (true);

-- ============================================================
-- Seed sample data (optional — delete or modify as needed)
-- ============================================================

insert into public.products (name, slug, type, short_desc, full_desc, price, is_new, is_hot, cover_image, status) values
  ('Cyber Samurai', 'cyber-samurai', 'character', '未来赛博朋克武士风格，霓虹蓝配暗红，支持所有角色。', '未来赛博朋克武士风格，霓虹蓝配暗红，支持所有角色。配备4K高清贴图，含普通版和高清版两套文件。', 9.99, true, true, 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80', 'published'),
  ('Pixel Forest', 'pixel-forest', 'space', '复古像素森林主题背景，16色经典调色板。', '复古像素森林主题背景，16色经典调色板。像素精度为16px，营造完美复古游戏氛围感。', 4.99, false, false, 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&q=80', 'published'),
  ('Neon Dragon', 'neon-dragon', 'character', '传说级东方龙皮肤，炫酷霓虹光效，飞行特效。', '传说级东方龙皮肤，炫酷霓虹光效，飞行特效。自带动画文件，即装即用。', 19.99, true, true, 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=800&q=80', 'published'),
  ('Arctic Fox', 'arctic-fox', 'pet', '北极狐主题皮肤，冰雪特效，冬天氛围感十足。', '北极狐主题皮肤，冰雪特效，冬天氛围感十足。支持桌面宠物模式。', 7.99, false, true, 'https://images.unsplash.com/photo-1474524955719-b9f87c50ce47?w=800&q=80', 'published'),
  ('Space Station Bundle', 'space-station-bundle', 'bundle', '太空站主题背景+宇航员角色套装，一次拥有。', '太空站主题背景+宇航员角色套装，一次拥有。含完整太空主题全家桶。', 24.99, true, false, 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=800&q=80', 'published')
on conflict (slug) do nothing;

insert into public.hero_configs (title, subtitle, background_image, target_link, cta_primary, status, sort_order) values
  ('Build Your Dream World', 'AI-generated characters, spaces & pets — ready to import into your Claworld dashboard.', 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80', '/marketplace', 'Browse Marketplace', 'active', 1)
on conflict do nothing;
