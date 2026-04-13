import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// ── Type helpers ────────────────────────────────────────────
export type DbProduct = {
  id: string;
  name: string;
  slug: string;
  type: string;
  short_desc: string | null;
  full_desc: string | null;
  price: number | null;
  currency: string;
  is_new: boolean;
  is_hot: boolean;
  is_limited: boolean;
  style_tags: string[];
  scene_tags: string[];
  cover_image: string | null;
  gallery_images: string[];
  preview_video: string | null;
  included_content: string[];
  compatibility_desc: string | null;
  usage_desc: string | null;
  copyright_desc: string | null;
  status: string;
  created_at: string;
  updated_at: string;
};

export type DbHero = {
  id: string;
  title: string | null;
  subtitle: string | null;
  background_image: string | null;
  target_link: string | null;
  cta_primary: string | null;
  cta_secondary: string | null;
  secondary_link: string | null;
  status: string;
  sort_order: number;
  created_at: string;
  updated_at: string;
};

export type DbUserAsset = {
  id: string;
  user_id: string;
  asset_type: string | null;
  source_type: string | null;
  source_id: string | null;
  title: string | null;
  cover_image: string | null;
  status: string;
  download_url: string | null;
  created_at: string;
  updated_at: string;
};
