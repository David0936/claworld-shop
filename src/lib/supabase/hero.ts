import { supabase, type DbHero } from './client';

/** List all hero configs */
export async function listHeroes(): Promise<DbHero[]> {
  const { data, error } = await supabase
    .from('hero_configs')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return data ?? [];
}

/** Get the active hero (first active, or fallback to first) */
export async function getActiveHero(): Promise<DbHero | null> {
  const { data, error } = await supabase
    .from('hero_configs')
    .select('*')
    .eq('status', 'active')
    .order('sort_order', { ascending: true })
    .limit(1)
    .single();

  if (error && error.code !== 'PGRST116') throw error;
  // Fallback: return first hero
  if (!data) {
    const { data: first } = await supabase
      .from('hero_configs')
      .select('*')
      .order('sort_order', { ascending: true })
      .limit(1)
      .single();
    return first ?? null;
  }
  return data;
}

/** Update a hero config */
export async function updateHero(
  id: string,
  patch: Partial<Omit<DbHero, 'id' | 'created_at' | 'updated_at'>>
): Promise<DbHero> {
  const { data, error } = await supabase
    .from('hero_configs')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Create a hero config */
export async function createHero(
  hero: Omit<DbHero, 'id' | 'created_at' | 'updated_at'>
): Promise<DbHero> {
  const { data, error } = await supabase
    .from('hero_configs')
    .insert(hero)
    .select()
    .single();
  if (error) throw error;
  return data;
}
