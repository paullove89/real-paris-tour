import Image from "next/image";
import { withBasePath } from "@/data/site";

export type PidgeScene = "croissant" | "cafe" | "velo" | "canal" | "museum" | "newspaper";

type BrandArtProps = {
  art: "logo" | "pidge" | PidgeScene;
  className?: string;
  decorative?: boolean;
  eager?: boolean;
};

export function BrandArt({ art, className, decorative = false, eager = false }: BrandArtProps) {
  const isLogo = art === "logo";
  const isPidge = art === "pidge";
  const src = isLogo ? "/brand/real-paris-logo.svg" : isPidge ? "/brand/pidge.svg" : `/brand/pidge/${art}.svg`;

  return (
    <Image
      src={withBasePath(src)}
      alt={decorative ? "" : isLogo ? "Real Paris Tours — PIDGE and his lilac croissant" : "PIDGE, our Parisian pigeon in his little beret"}
      width={isLogo ? 1254 : isPidge ? 425 : 256}
      height={isLogo ? 1254 : isPidge ? 390 : 256}
      className={className}
      loading={eager ? "eager" : "lazy"}
      unoptimized
    />
  );
}
