"use client";

import { useState } from "react";
import { withBasePath } from "@/data/site";

type SafeImageProps = {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  loading?: "eager" | "lazy";
  width?: number;
  height?: number;
  srcSet?: string;
  sizes?: string;
};

export function SafeImage({
  src,
  alt,
  className,
  fallbackSrc = "/images/placeholder-tour.svg",
  loading = "lazy",
  width,
  height,
  srcSet,
  sizes,
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(withBasePath(src));
  const resolvedFallbackSrc = withBasePath(fallbackSrc);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      width={width}
      height={height}
      srcSet={currentSrc === withBasePath(src) ? srcSet : undefined}
      sizes={sizes}
      onError={() => {
        if (currentSrc !== resolvedFallbackSrc) {
          setCurrentSrc(resolvedFallbackSrc);
        }
      }}
    />
  );
}
