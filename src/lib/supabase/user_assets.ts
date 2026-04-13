import { supabase, type DbUserAsset } from './client';

/** Save a DIY-generated asset to user_assets */
export async function saveGeneratedAsset({
  userId,
  title,
  coverImage,
  sourceId,
  downloadUrl,
}: {
  userId: string;
  title: string;
  coverImage: string;
  sourceId?: string;
  downloadUrl?: string;
}): Promise<DbUserAsset> {
  const { data, error } = await supabase
    .from('user_assets')
    .insert({
      user_id: userId,
      asset_type: 'generated',
      source_type: 'diy',
      source_id: sourceId ?? '',
      title,
      cover_image: coverImage,
      status: 'ready',
      download_url: downloadUrl ?? '',
    })
    .select()
    .single();
  if (error) throw error;
  return data;
}

/** List assets for a user */
export async function listUserAssets(
  userId: string
): Promise<DbUserAsset[]> {
  const { data, error } = await supabase
    .from('user_assets')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data ?? [];
}
