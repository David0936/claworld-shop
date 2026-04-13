import type { HeroConfig } from '@/types/hero';

export const mockHeroes: HeroConfig[] = [
  {
    id: 'hero-001',
    title: 'Build Your Dream World',
    subtitle: 'AI-generated characters, spaces & pets — ready to import into your Claworld dashboard.',
    backgroundImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
    targetLink: '/marketplace',
    ctaPrimary: 'Browse Marketplace',
    ctaSecondary: 'Try DIY Lab',
    secondaryLink: '/diy',
    status: 'active',
  },
  {
    id: 'hero-002',
    title: 'Neon Dragon — Now Available',
    subtitle: 'Legendary东方龙皮肤，炫酷霓虹光效。限量发售中。',
    backgroundImage: 'https://images.unsplash.com/photo-1577493340887-b7bfff550145?w=1600&q=80',
    targetLink: '/product/neon-dragon',
    ctaPrimary: 'View Details',
    ctaSecondary: 'See All Characters',
    secondaryLink: '/characters',
    status: 'active',
  },
  {
    id: 'hero-003',
    title: 'DIY Lab — Create Your Own',
    subtitle: '上传任意图片，AI生成专属角色或宠物。',
    backgroundImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1600&q=80',
    targetLink: '/diy',
    ctaPrimary: 'Start Creating',
    status: 'active',
  },
];

export function getActiveHero(): HeroConfig {
  return mockHeroes.find(h => h.status === 'active') ?? mockHeroes[0];
}
