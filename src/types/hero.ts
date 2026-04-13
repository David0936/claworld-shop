export interface HeroConfig {
  id: string;
  title: string;
  subtitle: string;
  backgroundImage: string;
  targetLink: string;
  ctaPrimary: string;
  ctaSecondary?: string;
  secondaryLink?: string;
  status: 'active' | 'inactive';
}
