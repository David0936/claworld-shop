import type { Metadata } from 'next';
import CategoryPage from '@/components/marketplace/CategoryPage';

export const metadata: Metadata = { title: 'Characters — CWORLD Marketplace' };

export default function CharactersPage() {
  return <CategoryPage type="character" title="Characters" subtitle="AI avatars, skins & costumes" />;
}
