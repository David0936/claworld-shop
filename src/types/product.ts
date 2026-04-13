export type ProductType = 'space' | 'character' | 'pet' | 'bundle' | 'diy';
export type ProductStatus = 'draft' | 'published' | 'archived';
export type LicenseType = 'personal' | 'enterprise';

export interface Product {
  id: string;
  name: string;
  slug: string;
  type: ProductType;
  shortDesc: string;
  fullDesc: string;
  price: number;
  originalPrice?: number;
  currency: string;
  isNew?: boolean;
  isHot?: boolean;
  isLimited?: boolean;
  styleTags: string[];
  sceneTags?: string[];
  coverImage: string;
  galleryImages: string[];
  previewVideo?: string;
  includedContent: string[];
  compatibilityDesc: string;
  usageDesc: string;
  copyrightDesc: string;
  licenseType: LicenseType;
  status: ProductStatus;
  rarity?: string;
  creator?: string;
  created_at?: string;
  downloadUrl?: string;
  fileSize?: number;
}

export interface ProductCardProps {
  product: Product;
  href: string;
  variant?: 'default' | 'featured' | 'compact';
}
