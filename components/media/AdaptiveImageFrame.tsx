"use client";

import Image from "next/image";
import { useCallback, useState, type ReactNode } from "react";
import {
  aspectClassFor,
  detectImageOrientation,
  type ImageOrientation,
} from "@/lib/image-orientation";

type AspectMode = "auto" | "landscape" | "portrait";

type Props = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Use a fixed ratio for grids so cards stay aligned. */
  aspectMode?: AspectMode;
  defaultOrientation?: ImageOrientation;
  children?: ReactNode;
};

function aspectFromMode(mode: AspectMode): string | null {
  if (mode === "landscape") return aspectClassFor("landscape");
  if (mode === "portrait") return aspectClassFor("portrait");
  return null;
}

export function AdaptiveImageFrame({
  src,
  alt,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
  priority = false,
  className = "",
  aspectMode = "auto",
  defaultOrientation = "portrait",
  children,
}: Props) {
  const fixedAspect = aspectFromMode(aspectMode);
  const [orientation, setOrientation] =
    useState<ImageOrientation>(defaultOrientation);

  const handleLoad = useCallback(
    (e: React.SyntheticEvent<HTMLImageElement>) => {
      if (aspectMode !== "auto") return;
      const img = e.currentTarget;
      if (img.naturalWidth > 0 && img.naturalHeight > 0) {
        setOrientation(
          detectImageOrientation(img.naturalWidth, img.naturalHeight),
        );
      }
    },
    [aspectMode],
  );

  const aspectClass =
    fixedAspect ?? aspectClassFor(orientation);

  return (
    <div
      className={`img-hover-wrap relative w-full bg-neutral-100 ${aspectClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className="img-hover object-cover"
        onLoad={handleLoad}
      />
      {children}
    </div>
  );
}
