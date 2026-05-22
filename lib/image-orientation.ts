export type ImageOrientation = "portrait" | "landscape" | "square";

export function detectImageOrientation(
  width: number,
  height: number,
): ImageOrientation {
  if (width <= 0 || height <= 0) return "portrait";
  const ratio = width / height;
  if (ratio > 1.12) return "landscape";
  if (ratio < 0.88) return "portrait";
  return "square";
}

export function aspectClassFor(orientation: ImageOrientation): string {
  switch (orientation) {
    case "landscape":
      return "aspect-[4/3]";
    case "square":
      return "aspect-square";
    default:
      return "aspect-[3/4]";
  }
}
