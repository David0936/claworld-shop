import type { UpdateArticle } from '@/types/update';

export const mockUpdates: UpdateArticle[] = [
  {
    id: 'upd-001',
    slug: 'welcome-to-claworld-shop',
    title: 'Welcome to Claworld Shop — Your Digital Asset Marketplace',
    subtitle: 'Everything you need to know about getting started.',
    category: 'announcement',
    coverImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    summary: 'Claworld Shop 上线！探索AI生成的数字资产，轻松导入本地化看板。',
    content: '## Welcome to Claworld Shop\n\nClaworld Shop 是围绕 AI 世界视觉资产的轻量商城系统，提供推荐商品展示、商品浏览与购买、账号资产绑定、DIY 生成等功能。\n\n[Getting Started Guide →](/updates/getting-started)',
    publishTime: '2026-04-13T10:00:00Z',
    author: 'Claworld Team',
    relatedProductIds: ['prod-001', 'prod-003'],
    readingTime: 3,
    tags: ['Welcome', 'Getting Started'],
  },
  {
    id: 'upd-002',
    slug: 'claworld-desktop-v2-launch',
    title: 'Claworld Desktop v2.0 发布 — 支持高清贴图与动画',
    category: 'release',
    coverImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80',
    summary: 'Claworld Desktop v2.0 正式发布，支持4K高清贴图、动画系统与角色映射2.0。',
    content: '## Claworld Desktop v2.0\n\n全新版本支持4K高清贴图、动画系统与角色映射2.0，兼容所有Shop资产。\n\n[Download Now →](https://claworld.cc/download)',
    publishTime: '2026-04-10T08:00:00Z',
    author: 'Claworld Team',
    relatedProductIds: ['prod-003', 'prod-006'],
    readingTime: 5,
    tags: ['Release', 'Desktop'],
  },
  {
    id: 'upd-003',
    slug: 'diy-lab-tutorial',
    title: 'DIY Lab 使用教程 — 5分钟生成专属角色',
    category: 'tutorial',
    coverImage: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80',
    summary: '手把手教你用 DIY Lab 生成专属角色或宠物。',
    content: '## DIY Lab 使用教程\n\n本教程将演示如何使用 DIY Lab 从零生成专属角色。\n\n1. 进入 DIY Lab\n2. 选择类型（角色/宠物）\n3. 上传参考图片\n4. 选择风格\n5. 生成并保存到 Library',
    publishTime: '2026-04-08T12:00:00Z',
    author: 'Claworld Team',
    relatedProductIds: [],
    readingTime: 4,
    tags: ['Tutorial', 'DIY'],
  },
  {
    id: 'upd-004',
    slug: 'cyberpunk-assets-guide',
    title: '赛博朋克风格素材推荐与使用指南',
    category: 'inspiration',
    coverImage: 'https://images.unsplash.com/photo-1514539079130-25950c84af65?w=800&q=80',
    summary: '盘点最值得拥有的赛博朋克风格资产，以及如何搭配使用。',
    content: '## 赛博朋克风格素材推荐\n\nCyberpunk风格一直是Claworld最受欢迎的主题之一。',
    publishTime: '2026-04-05T15:00:00Z',
    author: 'Claworld Team',
    relatedProductIds: ['prod-001', 'prod-003'],
    readingTime: 6,
    tags: ['Inspiration', 'Cyberpunk'],
  },
  {
    id: 'upd-005',
    slug: 'figma-to-claworld-workflow',
    title: '从 Figma 到 Claworld — 设计师工作流揭秘',
    category: 'tool',
    coverImage: 'https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=800&q=80',
    summary: '设计师如何将Figma中的作品导入Claworld，打造完整数字看板体验。',
    content: '## Figma → Claworld 工作流\n\n本指南介绍如何将Figma设计稿转化为Claworld资产。',
    publishTime: '2026-04-03T10:00:00Z',
    author: 'Claworld Team',
    relatedProductIds: [],
    readingTime: 8,
    tags: ['Tool', 'Workflow'],
  },
  {
    id: 'upd-006',
    slug: 'april-release-roundup',
    title: '4月新品速递 — 限定皮肤与春季套装',
    category: 'release',
    coverImage: 'https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80',
    summary: '樱花限定皮肤、Space Station套装同步上线，春季特惠进行中。',
    content: '## 4月新品速递\n\n本月重磅新品来了！',
    publishTime: '2026-04-01T09:00:00Z',
    author: 'Claworld Team',
    relatedProductIds: ['prod-007', 'prod-008'],
    readingTime: 3,
    tags: ['Release', 'April'],
  },
];

export function getUpdatesByCategory(category: string): UpdateArticle[] {
  if (category === 'all') return mockUpdates;
  return mockUpdates.filter(u => u.category === category);
}

export function getUpdateBySlug(slug: string): UpdateArticle | undefined {
  return mockUpdates.find(u => u.slug === slug);
}
