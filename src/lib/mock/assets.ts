import type { UserAsset } from '@/types/asset';

export const mockAssets: UserAsset[] = [];

export function getUserAssets(tab: string): UserAsset[] {
  // In real app, filter by user's actual assets
  return mockAssets;
}
