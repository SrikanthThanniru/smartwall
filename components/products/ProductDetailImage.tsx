"use client";

import { AdaptiveImageFrame } from "@/components/media/AdaptiveImageFrame";

type Props = {
  src: string;
  alt: string;
};

export function ProductDetailImage({ src, alt }: Props) {
  return (
    <AdaptiveImageFrame
      src={src}
      alt={alt}
      priority
      sizes="(max-width: 1024px) 100vw, 50vw"
    />
  );
}
