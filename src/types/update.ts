export type ArticleCategory = 'announcement' | 'release' | 'tutorial' | 'tool' | 'inspiration';

export interface UpdateArticle {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: ArticleCategory;
  coverImage: string;
  summary: string;
  content: string;
  publishTime: string;
  author: string;
  relatedProductIds?: string[];
  readingTime?: number;
  tags?: string[];
}
