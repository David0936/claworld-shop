import type { Metadata } from 'next';
import CategoryPage from '@/components/marketplace/CategoryPage';

export const metadata: Metadata = { title: 'Pets — CWORLD Marketplace' };

export default function PetsPage() {
  return <CategoryPage type="pet" title="Pets" subtitle="Desktop companions & animal avatars" />;
}
