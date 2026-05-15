import type { HeroSlide, PartnerBanner } from "@/lib/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    title: "Transform Your Space",
    subtitle:
      "Discover our curated collection of premium wall paints, wallpapers, primers, and décor—crafted for beautiful, lasting walls.",
    cta: "Explore collections",
    href: "/products",
    image:
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=2000&q=80",
    accent: "from-black/60 to-black/20",
  },
  {
    id: "2",
    title: "Luxury wallpapers & murals",
    subtitle:
      "Non-toxic, premium wallpapers and feature walls—curated to set the mood for every room.",
    cta: "View wallpapers",
    href: "/products?category=wallpapers",
    image: "/products/wallpapers/tropical-jungle-mural.png",
    accent: "from-black/60 to-black/20",
  },
  // {
  //   id: "3",
  //   title: "Institution-ready bundles",
  //   subtitle:
  //     "Classroom and campus palettes with educational kits—scalable for partners and procurement teams.",
  //   cta: "Shop bundles",
  //   href: "/products?category=educational-bundles",
  //   image:
  //     "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=2000&q=80",
  //   accent: "from-black/60 to-black/20",
  // },
];

export const partnerBanners: PartnerBanner[] = [
  {
    id: "p1",
    title: "Publisher spotlight: Design literacy series",
    description:
      "Institutional pricing on companion workbooks when bundled with SmartWall educational paints.",
    sponsor: "Partner: National Design Press",
    href: "/partners",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=80",
    variant: "home",
  },
  {
    id: "p2",
    title: "OEM low-VOC program for campuses",
    description:
      "Certified applicator network and procurement dashboards—connects to your future admin panel.",
    sponsor: "Partner: GreenBuild OEM",
    href: "/partners",
    image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1200&q=80",
    variant: "featured",
  },
  {
    id: "p3",
    title: "Category sponsor: Premium primers",
    description:
      "Rotational slot for category-level promotion—static or scheduled rotation via admin.",
    sponsor: "Partner: ShieldCo Primers",
    href: "/products?category=primers-finishes",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1200&q=80",
    variant: "category",
  },
];
