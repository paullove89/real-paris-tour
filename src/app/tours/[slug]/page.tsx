import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPrimaryBookingUrl } from "@/data/booking";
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

  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-amber-700">{tour.neighborhood}</p>
        <h1 className="mt-2 text-6xl uppercase leading-none text-zinc-900">{tour.title}</h1>
        {tour.onRequest ? (
          <p className="mt-4 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-zinc-800">Contact us for dates, prices and the right guide for your visit. Tickets, transport and any extras will be agreed before confirmation.</p>
        ) : null}
        <p className="mt-3 text-zinc-600">Prices and tour details are provisional. Contact us to confirm arrangements; an enquiry does not reserve places.</p>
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

        {tour.coverImage ? (
          <TourPhoto
            src={tour.coverImage}
            className="mt-6"
            imageClassName="h-72 w-full rounded-[2rem] border-2 border-zinc-300 object-cover sm:h-96"
            sizes="(min-width: 900px) 830px, 95vw"
            loading="eager"
          />
        ) : null}

        <div className="mt-6 grid gap-3 rounded-[2rem] border-2 border-zinc-300 bg-zinc-50 p-4 sm:grid-cols-3">
          <p className="rounded-2xl border border-zinc-200 bg-white/70 p-3 text-sm text-zinc-700">
            <span className="font-label block text-[10px] uppercase text-zinc-500">{tour.durationEstimate ? "Typical duration" : "Duration"}</span>
            <span className="mt-1 block font-semibold">{tour.duration}</span>
          </p>
          <p className="rounded-2xl border border-zinc-200 bg-white/70 p-3 text-sm text-zinc-700">
            <span className="font-label block text-[10px] uppercase text-zinc-500">Price</span>
            <span className="mt-1 block font-semibold">{formatTourPriceEur(tour.priceEur)}</span>
          </p>
          <p className="rounded-2xl border border-zinc-200 bg-white/70 p-3 text-sm text-zinc-700">
            <span className="font-label block text-[10px] uppercase text-zinc-500">Group</span>
            <span className="mt-1 block font-semibold">{tour.groupSize}</span>
          </p>
        </div>

        {tour.departureTime ? (
          <p className="mt-4 text-zinc-700"><strong>Departure:</strong> {tour.departureTime} (Paris local time), planned for selected dates.</p>
        ) : null}

        <h2 className="mt-8 text-4xl uppercase leading-none text-zinc-900">Highlights</h2>
        <ul className="mt-4 list-disc space-y-2 pl-5 text-zinc-700">
          {tour.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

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

        {tour.galleryImages?.length ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {tour.galleryImages.map((image) => (
              <TourPhoto
                key={image}
                src={image}
                imageClassName="h-56 w-full rounded-[1.75rem] border-2 border-zinc-300 object-cover"
                sizes="(min-width: 640px) 400px, 90vw"
              />
            ))}
          </div>
        ) : null}

        {tour.historicalImages?.length ? (
          <section className="mt-10">
            <h2 className="text-4xl uppercase leading-none text-zinc-900">Paris through time</h2>
            <div className="mt-6 space-y-8">
              {tour.historicalImages.map((item) => (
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
            {tour.format === "custom" ? "Tell us what you have in mind" : "Enquire about this tour"}
          </Link>
        </div>
      </div>
    </section>
  );
}
