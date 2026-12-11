import type { Metadata } from "next";
import Link from "next/link";
import { getPrimaryBookingUrl } from "@/data/booking";
import { tours } from "@/data/tours";

export const metadata: Metadata = {
  title: "Book a tour | Real Paris Tours",
  robots: { index: false, follow: false },
};

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-6 sm:px-6 sm:py-12">
      <h1 className="text-4xl leading-none sm:text-6xl">Book a tour</h1>
      <p className="mt-3 text-zinc-700">Choose a tour to find a date and time.</p>
      <ul className="mt-5 divide-y divide-zinc-200">
        {tours.map((tour) => (
          <li key={tour.slug}>
            <Link href={getPrimaryBookingUrl(tour.slug)} className="flex min-h-11 items-center justify-between gap-3 py-3 font-semibold text-[#305135] underline underline-offset-4">
              {tour.title}<span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
