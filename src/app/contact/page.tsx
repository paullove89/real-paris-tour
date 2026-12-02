import type { Metadata } from "next";
import { Suspense } from "react";
import { TourEnquiry } from "@/components/TourEnquiry";

export const metadata: Metadata = {
  title: "Contact | Real Paris Tours",
  description: "Contact Real Paris Tours for private tours, custom requests, and support.",
};

export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Contact</h1>
        <p className="mt-3 text-zinc-600">Questions or private tour requests? Send us a message.</p>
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
