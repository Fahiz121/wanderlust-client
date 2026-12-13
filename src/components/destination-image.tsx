"use client";

import Image from "next/image";
import { useState } from "react";

import {
  destinationFallbackImages,
  hashString,
  resolveDestinationImage,
} from "@/lib/destination-image";

export function DestinationImage({
  src,
  alt,
  seed,
  sizes = "100vw",
  className,
  preload = false,
}: {
  src: string;
  alt: string;
  seed: string;
  sizes?: string;
  className?: string;
  preload?: boolean;
}) {
  const fallback =
    destinationFallbackImages[hashString(seed) % destinationFallbackImages.length];
  const [currentSrc, setCurrentSrc] = useState(() =>
    resolveDestinationImage(src, seed),
  );

  return (
    <Image
      src={currentSrc}
      alt={alt}
      fill
      sizes={sizes}
      preload={preload}
      className={className}
      onError={() => setCurrentSrc(fallback)}
    />
  );
}
