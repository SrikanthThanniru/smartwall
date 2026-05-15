import type { CategoryId, Product } from "@/lib/types";
import { featuredWallpaperProducts } from "@/lib/data/featured-wallpapers";

function categoryLabel(c: CategoryId): string {
  const map: Record<CategoryId, string> = {
    "wall-paints": "Wall Paints",
    wallpapers: "Wallpapers",
    "primers-finishes": "Primers & Finishes",
    "tools-accessories": "Tools & Accessories",
    "educational-bundles": "Educational Bundles",
  };
  return map[c];
}

const paintNames = [
  "Nordic Sage",
  "Monsoon Mist",
  "Terracotta Dawn",
  "Indigo Study",
  "Linen Whisper",
  "Forest Canopy",
  "Coral Classroom",
  "Basalt Matte",
  "Sunlit Ochre",
  "Pearl Quartz",
];

const primerNames = ["Universal Grip Primer", "Moisture Guard Sealer", "Stain Block White", "Metal Prep Coat"];

const toolNames = [
  "Pro Roller Set (9\")",
  "Angled Trim Brush Pack",
  "Extension Pole Pro",
  "Floor & Furniture Cover Kit",
  "Masking & Edge Guard Bundle",
];

const bundleNames = [
  "STEM Lab Refresh Kit",
  "Library Quiet-Tone Pack",
  "Maker Space Color System",
  "Admin Wing Neutrals",
];

const images: Partial<Record<CategoryId, string[]>> = {
  "wall-paints": [
    "https://images.unsplash.com/photo-1589939705384-5185137a7f9f?w=900&q=80",
    "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=900&q=80",
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80",
  ],
  "primers-finishes": [
    "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=900&q=80",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=900&q=80",
  ],
  "tools-accessories": [
    "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=80",
    "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=900&q=80",
  ],
  "educational-bundles": [
    "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=900&q=80",
    "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=900&q=80",
  ],
};

function slugify(input: string, suffix: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "") + suffix
  );
}

function pickImage(category: CategoryId, index: number): string {
  const list = images[category];
  if (!list?.length) return "/products/wallpapers/vertical-pin-stripe.png";
  return list[index % list.length]!;
}

function buildProducts(): Product[] {
  const items: Product[] = [];
  let n = 0;

  const add = (
    category: CategoryId,
    name: string,
    price: number,
    compareAt: number | undefined,
    tags: string[],
  ) => {
    const slug = slugify(name, "");
    const id = `sw-${String(++n).padStart(3, "0")}`;
    items.push({
      id,
      slug: `${slug}-${n}`,
      name,
      shortDescription: `Curated for SmartWall ${categoryLabel(category)} customers.`,
      description: `${name} is formulated for Indian climates, classroom durability, and low-odor application. Pair with SmartWall primers for best coverage. Suitable for institutional procurement and home projects alike.`,
      price,
      compareAtPrice: compareAt,
      category,
      tags,
      image: pickImage(category, n),
      inStock: n % 11 !== 0,
    });
  };

  paintNames.forEach((name, i) =>
    add("wall-paints", `${name} Emulsion — 4L`, 1899 + i * 120, i % 3 === 0 ? 2299 : undefined, [
      "low-voc",
      "washable",
    ]),
  );
  primerNames.forEach((name, i) =>
    add("primers-finishes", name, 799 + i * 150, undefined, ["prep", "sealer"]),
  );
  toolNames.forEach((name, i) =>
    add("tools-accessories", name, 349 + i * 175, i === 0 ? 499 : undefined, ["pro", "kit"]),
  );
  bundleNames.forEach((name, i) =>
    add(
      "educational-bundles",
      name,
      12999 + i * 1500,
      15999,
      ["institution", "bundle", "guide"],
    ),
  );

  // Pad toward 50-product scale with variants
  const extraPaints = [
    "Clay Studio",
    "Sky Atrium",
    "Moss Library",
    "Sandstone Hall",
    "Inkboard Matte",
    "Chalk-Friendly White",
    "Playroom Spectrum Set",
    "Auditorium Deep Tone",
    "Corridor High-Traffic",
    "Cafeteria Easy-Clean",
  ];
  extraPaints.forEach((name, i) =>
    add("wall-paints", `${name} — 1L`, 549 + i * 40, undefined, ["touch-up", "sample"]),
  );

  return items;
}

export const products: Product[] = [
  ...featuredWallpaperProducts,
  ...buildProducts(),
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: CategoryId | "all"): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}
