import type { Metadata } from "next";
import { WalkBooking } from "./walk-booking";

export const metadata: Metadata = {
  title: "Book a walking tour | Real Paris Tours",
  robots: { index: false, follow: false },
};

export default function BookingPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="font-label text-sm uppercase text-[var(--brand-primary)]">Real Paris Tours · Walking tours</p>
      <h1 className="mt-2 text-4xl leading-none sm:text-6xl">Find a walk that fits</h1>
      <WalkBooking />
    </section>
  );
}
