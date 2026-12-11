import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMediaByPath } from "@/data/media";
import { getPrimaryBookingUrl, pilotWalkSlug, walkingBookingPreview } from "@/data/booking";
import { TourPhoto } from "@/components/TourPhoto";
import { formatTourPriceEur, getTourBySlug, tours } from "@/data/tours";

type TourDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: TourDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    return {
      title: "Tour Not Found | Real Paris Tours",
    };
  }

  return {
    title: `${tour.title} | Real Paris Tours`,
    description: tour.summary ?? tour.description,
  };
}

export function generateStaticParams() {
  return tours.map((tour) => ({ slug: tour.slug }));
}

export default async function TourDetailPage({ params }: TourDetailPageProps) {
  const { slug } = await params;
  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  const pilot = walkingBookingPreview && tour.slug === pilotWalkSlug;
  const seenImages = new Set([tour.coverImage]);
  const historicalImages = (tour.historicalImages ?? []).filter(({ src }) => {
    if (seenImages.has(src)) return false;
    seenImages.add(src);
    return true;
  });
  const galleryImages = (tour.galleryImages ?? []).filter((src) => {
    if (seenImages.has(src)) return false;
    seenImages.add(src);
    return true;
  });

  return (
    <section className="py-8 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-amber-700">{tour.neighborhood}</p>
        <h1 className="mt-2 text-[clamp(2.45rem,9vw,4rem)] uppercase leading-[1.03] text-zinc-900">{tour.title}</h1>
        {tour.summary ? <p className="mt-3 max-w-2xl text-xl leading-snug text-zinc-700">{tour.summary}</p> : null}
        <div className="mt-5 grid grid-cols-3 gap-1.5 rounded-xl border border-zinc-300 bg-zinc-50 p-2 sm:gap-3 sm:p-3">
          <p className="rounded-2xl border border-zinc-200 bg-white/70 p-2 text-sm sm:p-3 text-zinc-700">
            <span className="font-label block text-[10px] uppercase text-zinc-500">{tour.durationEstimate ? "Typical duration" : "Duration"}</span>
            <span className="mt-1 block font-semibold">{tour.duration}</span>
          </p>
          <p className="rounded-2xl border border-zinc-200 bg-white/70 p-2 text-sm sm:p-3 text-zinc-700">
            <span className="font-label block text-[10px] uppercase text-zinc-500">Price</span>
            <span className="mt-1 block font-semibold">{formatTourPriceEur(tour.priceEur)}</span>
          </p>
          <p className="rounded-2xl border border-zinc-200 bg-white/70 p-2 text-sm sm:p-3 text-zinc-700">
            <span className="font-label block text-[10px] uppercase text-zinc-500">Group</span>
            <span className="mt-1 block font-semibold">{tour.groupSize}</span>
          </p>
        </div>

        {tour.departureTime ? (
          <p className="mt-4 text-zinc-700"><strong>Planned start:</strong> {tour.departureTime} (Paris local time), on selected dates.{tour.format === "bike" ? " English only for now." : ""}</p>
        ) : null}

        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <Link href={getPrimaryBookingUrl(tour.slug)} className="inline-flex min-h-11 items-center rounded-full bg-[#305135] px-5 py-2 font-bold text-white hover:bg-[#243d28]">{pilot ? "Try the booking demo" : tour.format === "custom" ? "Tell us what you have in mind" : "Ask about this tour"}</Link>
          <span className="text-sm text-zinc-700">{pilot ? "No real reservations or payments." : "Preview only. No bookings yet."}</span>
        </div>

        {tour.coverImage ? (
          <TourPhoto
            src={tour.coverImage}
            className="mt-6"
            imageClassName="h-52 w-full rounded-[1.5rem] border-2 border-zinc-300 object-cover sm:h-96"
            sizes="(min-width: 900px) 830px, 95vw"
            caption={getMediaByPath(tour.coverImage)?.title}
            loading="eager"
          />
        ) : null}

        <h2 className="mt-8 text-3xl uppercase leading-none text-zinc-900 sm:text-4xl">What to expect</h2>
        {tour.descriptionHtml ? (
          <div
            className="mt-4 max-w-3xl text-lg leading-7 text-zinc-700 [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2"
            dangerouslySetInnerHTML={{ __html: tour.descriptionHtml }}
          />
        ) : (
          <div className="mt-4 max-w-3xl space-y-4 text-lg leading-7 text-zinc-700">
            {tour.description.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}

        <h2 className="mt-8 text-4xl uppercase leading-none text-zinc-900">Highlights</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-700">
          {tour.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {galleryImages.length > 0 ? (
          <section aria-labelledby="tour-gallery-title" className="mt-10 border-t border-zinc-300 pt-7 sm:mt-12">
            <h2 id="tour-gallery-title" className="text-3xl uppercase leading-none text-zinc-900 sm:text-4xl">
              {tour.format === "custom" ? "Ideas for your route" : "In pictures"}
            </h2>
            <p className="mt-2 text-base text-zinc-600">
              {tour.format === "custom" ? "A few places to start planning. We’ll shape the route around you." : "Views from the area. Exact stops can vary on the day."}
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-6">
              {galleryImages.map((src) => (
                <TourPhoto
                  key={src}
                  src={src}
                  className="overflow-hidden rounded-[1.5rem] border border-zinc-300 bg-white/70 pb-3 [&_figcaption]:px-3"
                  imageClassName="aspect-[3/2] w-full border-b border-zinc-200 object-cover"
                  sizes="(min-width: 900px) 410px, (min-width: 640px) 46vw, 92vw"
                  caption={getMediaByPath(src)?.title}
                />
              ))}
            </div>
          </section>
        ) : null}

        {tour.practicalInfo?.length ? (
          <div className="mt-8 rounded-[2rem] border-2 border-zinc-300 bg-zinc-50 p-6">
            <h2 className="text-4xl uppercase leading-none text-zinc-900">Good to know</h2>
            <div className="mt-5 space-y-5">
              {tour.practicalInfo.map((item) => (
                <div key={item.title}>
                  <h3 className="text-xl font-semibold text-zinc-900">{item.title}</h3>
                  <p className="mt-2 text-lg leading-7 text-zinc-700">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {historicalImages.length > 0 ? (
          <section className="mt-10">
            <h2 className="text-4xl uppercase leading-none text-zinc-900">Paris through time</h2>
            <div className="mt-6 space-y-8">
              {historicalImages.map((item) => (
                <div key={item.src} className="rounded-[2rem] border-2 border-zinc-300 bg-zinc-50 p-4 sm:p-6">
                  <TourPhoto src={item.src} imageClassName="max-h-[42rem] h-auto w-full rounded-2xl object-contain" sizes="(min-width: 900px) 780px, 90vw" caption={item.caption} />
                  <p className="mt-4 text-lg leading-7 text-zinc-700">{item.context}</p>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={getPrimaryBookingUrl(tour.slug)}
            className="font-label inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm uppercase text-white transition hover:bg-zinc-700"
          >
            {pilot ? "Try the booking demo" : tour.format === "custom" ? "Tell us what you have in mind" : "Enquire about this tour"}
          </Link>
        </div>
      </div>
    </section>
  );
}
