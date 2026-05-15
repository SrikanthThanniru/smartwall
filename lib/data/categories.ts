import type { CategoryId } from "@/lib/types";

export const categories: {
  id: CategoryId;
  label: string;
  description: string;
  icon: string;
}[] = [
  {
    id: "wall-paints",
    label: "Wall Paints",
    description: "Low-VOC emulsions, textures, and designer palettes",
    icon: "🎨",
  },
  {
    id: "wallpapers",
    label: "Wallpapers",
    description: "Premium rolls, murals, and acoustic-friendly prints",
    icon: "🖼️",
  },
  {
    id: "primers-finishes",
    label: "Primers & Finishes",
    description: "Prep, sealers, and durable topcoats",
    icon: "✨",
  },
  {
    id: "tools-accessories",
    label: "Tools & Accessories",
    description: "Rollers, brushes, masking, and safe application kits",
    icon: "🧰",
  },
  {
    id: "educational-bundles",
    label: "Educational Bundles",
    description: "Institution-ready kits with guides for classrooms",
    icon: "📚",
  },
];

export function categoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}
