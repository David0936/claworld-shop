import type { Metadata } from 'next';
import CategoryPage from '@/components/marketplace/CategoryPage';

export const metadata: Metadata = { title: 'Spaces — CWORLD Marketplace' };

export default function SpacesPage() {
  return <CategoryPage type="space" title="Spaces" subtitle="Backgrounds, environments & scenes" />;
}
