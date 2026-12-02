import type { Metadata } from "next";
import { TourCard } from "@/components/TourCard";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Tours | Real Paris Tours",
  description: "Browse our current Paris experiences, from a bike highlights tour to a walking tour of the city's north-east.",
};

export default function ToursPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-zinc-500">Tours</p>
        <h1 className="mt-2 text-6xl uppercase leading-none text-zinc-900">Current tours</h1>
        <p className="mt-3 max-w-2xl text-zinc-600">
          Paris Highlights by bike launches at 09:00 Paris time on selected dates. Walking tours are in preparation with approved local guides. Contact us to confirm availability and final details.
        </p>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {tours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
}
