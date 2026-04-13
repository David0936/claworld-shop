import { supabase, type DbProduct } from './client';

/** List all published products */
export async function listProducts({
  type,
  status = 'published',
}: {
  type?: string;
  status?: string;
} = {}): Promise<DbProduct[]> {
  let q = supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (status) q = q.eq('status', status);
  if (type) q = q.eq('type', type);

  const { data, error } = await q;
  if (error) throw error;
  return data ?? [];
}

/** Get one product by id or slug */
export async function getProduct(
  field: 'id' | 'slug',
  value: string
): Promise<DbProduct | null> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq(field, value)
    .eq('status', 'published')
    .single();
  if (error) return null;
  return data;
}

/** Get featured / hot products */
export async function getHotProducts(limit = 4): Promise<DbProduct[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_hot', true)
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

/** Get new products */
export async function getNewProducts(limit = 4): Promise<DbProduct[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('is_new', true)
    .eq('status', 'published')
    .order('created_at', { ascending: false })
    .limit(limit);
  if (error) throw error;
  return data ?? [];
}

/** Create a new product (admin) */
export async function createProduct(
  product: Omit<DbProduct, 'id' | 'created_at' | 'updated_at'>
): Promise<DbProduct> {
  const { data, error } = await supabase
    .from('products')
    .insert(product)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Update a product (admin) */
export async function updateProduct(
  id: string,
  patch: Partial<Omit<DbProduct, 'id' | 'created_at' | 'updated_at'>>
): Promise<DbProduct> {
  const { data, error } = await supabase
    .from('products')
    .update({ ...patch, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** Toggle product status (admin) */
export async function toggleProductStatus(
  id: string
): Promise<DbProduct> {
  const { data: current } = await supabase
    .from('products')
    .select('status')
    .eq('id', id)
    .single();

  const newStatus = current?.status === 'published' ? 'draft' : 'published';
  return updateProduct(id, { status: newStatus });
}
