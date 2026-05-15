export interface GalleryShot {
  src: string;
  caption: string;
  /** Optional hint for “shop this look” deep links */
  href?: string;
}

export const galleryShots: GalleryShot[] = [
  {
    src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    caption: "Warm neutrals for learning lounges",
    href: "/products?category=wall-paints",
  },
  {
    src: "https://images.unsplash.com/photo-1615873968403-89e068629265?w=1200&q=80",
    caption: "Feature walls with premium wallpaper",
    href: "/products?category=wallpapers",
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200&q=80",
    caption: "Campus-ready palettes",
    href: "/products?category=educational-bundles",
  },
  {
    src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
    caption: "Studio textures & light control",
    href: "/products",
  },
  {
    src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80",
    caption: "Prep & primer stages",
    href: "/products?category=primers-finishes",
  },
  {
    src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    caption: "Residential calm with institutional durability",
    href: "/products?category=wall-paints",
  },
];
