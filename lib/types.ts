export type CategoryId =
  | "wall-paints"
  | "wallpapers"
  | "primers-finishes"
  | "tools-accessories"
  | "educational-bundles";

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  category: CategoryId;
  tags: string[];
  image: string;
  inStock: boolean;
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  /** Short inspirational chips shown under the subtitle */
  highlights?: readonly string[];
  cta: string;
  href: string;
  image: string;
  accent: string;
}

export interface PartnerBanner {
  id: string;
  title: string;
  description: string;
  sponsor: string;
  href: string;
  image: string;
  variant: "home" | "category" | "featured";
}
