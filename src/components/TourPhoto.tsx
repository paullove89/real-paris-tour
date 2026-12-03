import Link from "next/link";
import { SafeImage } from "@/components/SafeImage";
import { getMediaByPath } from "@/data/media";
import { withBasePath } from "@/data/site";

type TourPhotoProps = {
  src: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  loading?: "eager" | "lazy";
  caption?: string;
};

export function TourPhoto({ src, alt, className, imageClassName, sizes, loading = "lazy", caption }: TourPhotoProps) {
  const media = getMediaByPath(src);
  return (
    <figure className={className}>
      <SafeImage
        src={src}
        alt={alt ?? media?.alt ?? "Paris tour photograph"}
        className={imageClassName}
        loading={loading}
        width={media?.width}
        height={media?.height}
        srcSet={media ? `${withBasePath(media.thumbnail)} 640w, ${withBasePath(media.src)} ${media.width}w` : undefined}
        sizes={sizes}
      />
      {media ? (
        <figcaption className="mt-2 text-sm leading-5 text-zinc-600">
          {caption ? <span className="mb-1 block">{caption}</span> : null}
          {media.author}{" · "}
          <Link href={`/image-credits#${media.id}`} className="underline decoration-amber-400 underline-offset-2">{media.license}</Link>
        </figcaption>
      ) : null}
    </figure>
  );
}
