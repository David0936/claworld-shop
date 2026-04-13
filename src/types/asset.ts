export type AssetType = 'purchase' | 'generated';
export type SourceType = 'product' | 'diy';
export type AssetStatus = 'ready' | 'processing' | 'failed';

export interface UserAsset {
  id: string;
  assetType: AssetType;
  sourceType: SourceType;
  sourceId: string;
  title: string;
  coverImage: string;
  status: AssetStatus;
  downloadUrl?: string;
  createdAt: string;
  productType?: string;
}
