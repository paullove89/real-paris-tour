import { walkGallery } from "@/data/gallery";
import { TourPhoto } from "@/components/TourPhoto";

export function PhotoGallery() {
  return (
    <section className="border-y-2 border-zinc-300 bg-[linear-gradient(180deg,_#f3ead3_0%,_#efe5c8_100%)] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-zinc-500">Field notes</p>
        <h2 className="mt-2 text-4xl uppercase sm:text-5xl leading-none text-zinc-900">A closer look</h2>
        <p className="mt-3 max-w-3xl text-zinc-600">
          The river, the canals and the streets between them. Here’s what you might notice when there’s time to stop.
        </p>
        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {walkGallery.map((photo) => (
            <div
              key={photo.src}
              className="mb-4 overflow-hidden rounded-[1.75rem] border-2 border-zinc-300 bg-white/90 shadow-[0_12px_26px_rgba(84,73,34,0.12)]"
            >
              <TourPhoto
                src={photo.src}
                alt={photo.alt}
                className="pb-3 [&_figcaption]:px-3"
                imageClassName="h-auto w-full object-cover"
                sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 90vw"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
