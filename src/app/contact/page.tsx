import type { Metadata } from "next";
import { Suspense } from "react";
import { TourEnquiry } from "@/components/TourEnquiry";

export const metadata: Metadata = {
  title: "Contact | Real Paris Tours",
  description: "Ask Real Paris Tours about the routes we’re preparing, or tell us what you’d like to see.",
};

export default function ContactPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Let’s talk about your visit</h1>
        <p className="mt-3 text-zinc-600">Not sure which tour would suit you? Tell us when you’ll be in Paris, how many are coming and what you’d like to see. We’re not taking bookings yet.</p>
        <p className="mt-2 text-zinc-700">
          Prefer email? Reach us at{" "}
          <a className="font-semibold text-zinc-900 underline decoration-amber-300 underline-offset-4" href="mailto:info@realparis.tours">
            info@realparis.tours
          </a>
          .
        </p>
        <Suspense fallback={<p className="mt-8 text-zinc-700">Email us with your preferred tour, dates and number of guests. An enquiry does not reserve places.</p>}>
          <TourEnquiry />
        </Suspense>
      </div>
    </section>
  );
}
