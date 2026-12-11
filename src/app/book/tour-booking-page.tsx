import Link from "next/link";
import { getBookingTour } from "@/data/booking";
import type { Tour } from "@/data/tours";
import { WalkBooking } from "./walk-booking";

export function TourBookingPage({ tour }: { tour: Tour }) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-12">
      <Link href="/tours/" className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">Choose another tour</Link>
      <h1 className="text-4xl leading-none sm:text-6xl">{tour.title}</h1>
      <WalkBooking key={tour.slug} tour={getBookingTour(tour)} />
    </section>
  );
}
