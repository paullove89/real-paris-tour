import Link from "next/link";
import { TourPhoto } from "@/components/TourPhoto";
import { formatTourPriceEur, type Tour } from "@/data/tours";
import { BrandArt, type PidgeScene } from "@/components/BrandArt";

const tourPidge: Record<string, PidgeScene> = {
  "bike-highlights-paris": "velo",
  "the-real-paris-tour": "canal",
  "louvre-highlights-tour": "museum",
  "orsay-museum-tour": "museum",
  "montmartre-walking-tour": "cafe",
  "custom-paris-tour": "newspaper",
};

type TourCardProps = {
  tour: Tour;
};

export function TourCard({ tour }: TourCardProps) {
  const summaryText =
    typeof tour.summary === "string" && tour.summary.trim().length > 0
      ? tour.summary.trim()
      : tour.description.length > 220
        ? `${tour.description.slice(0, 220).replace(/\s+\S*$/, "").trim()}...`
        : tour.description;

  return (
    <article className="relative flex h-full min-w-0 flex-col rounded-[2rem] border-2 border-zinc-300 bg-[rgba(255,250,239,0.92)] p-4 sm:p-5 shadow-[0_12px_30px_rgba(84,73,34,0.12)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(84,73,34,0.18)]">
      {tour.onRequest && (
        <p className="font-label mb-3 w-fit rounded-full bg-amber-100 px-4 py-2 text-sm uppercase text-amber-900">Dates on request</p>
      )}
      {tour.coverImage ? (
        <TourPhoto
          src={tour.coverImage}
          className="mb-4"
          sizes="(min-width: 1200px) 540px, (min-width: 768px) 45vw, 90vw"
          imageClassName="h-44 w-full rounded-[1.5rem] border border-zinc-300 object-cover"
          loading="lazy"
        />
      ) : null}
      <p className="font-label inline-flex w-fit rotate-[-2deg] rounded-full border border-amber-300 bg-amber-100 px-3 py-1 text-[10px] uppercase text-amber-900">
        {tour.neighborhood}
      </p>
      <div className="mt-4 flex items-center gap-3">
        <h3 className="font-display min-w-0 flex-1 break-words text-[clamp(1.55rem,7vw,1.875rem)] uppercase leading-none text-zinc-900">{tour.title}</h3>
        <BrandArt art={tourPidge[tour.slug] ?? "croissant"} decorative className="h-12 w-12 shrink-0 sm:h-16 sm:w-16" />
      </div>
      <p className="mt-3 text-base leading-6 text-zinc-700">{summaryText}</p>
      <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-zinc-700">
        <p className="rounded-2xl border border-zinc-200 bg-white/65 p-3">
          <span className="font-label block text-[10px] uppercase text-zinc-500">{tour.durationEstimate ? "Typical duration" : "Duration"}</span>
          <span className="mt-1 block font-semibold text-zinc-900">{tour.duration}</span>
        </p>
        <p className="rounded-2xl border border-zinc-200 bg-white/65 p-3">
          <span className="font-label block text-[10px] uppercase text-zinc-500">Price</span>
          <span className="mt-1 block font-semibold text-zinc-900">{formatTourPriceEur(tour.priceEur)}</span>
        </p>
      </div>
      <p className="font-label mt-4 text-[11px] uppercase text-zinc-600">{tour.departureTime ? `${tour.departureTime} · ` : ""}{tour.groupSize}</p>
      <Link
        href={`/tours/${tour.slug}`}
        className="font-label mt-5 inline-flex min-h-11 w-fit items-center rounded-full bg-zinc-900 px-4 py-2.5 text-sm uppercase text-white transition hover:bg-zinc-700"
      >
        View details
      </Link>
    </article>
  );
}
