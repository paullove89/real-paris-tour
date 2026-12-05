import type { Metadata } from "next";
import { TourCard } from "@/components/TourCard";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Tours | Real Paris Tours",
  description: "Explore outdoor Paris bike rides, neighbourhood walks and private tours with Real Paris Tours.",
};

export default function ToursPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-zinc-500">Tours</p>
        <h1 className="mt-2 text-[clamp(2.6rem,9vw,4rem)] uppercase leading-[1.04] text-zinc-900">Paris by bike and on foot</h1>
        <p className="mt-3 max-w-2xl text-zinc-600">
          Ride the Seine for the big picture, or pick a neighbourhood and spend a little longer there. These are the outdoor tours we’re preparing for launch. You can ask about a route or tell us what you’d like to see on a private outing.
        </p>
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-5">
          {tours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      </div>
    </section>
  );
}
