import type { Metadata } from "next";
import { Suspense } from "react";
import { TourEnquiry } from "@/components/TourEnquiry";

export const metadata: Metadata = {
  title: "Contact | Real Paris Tours",
  description: "Contact Real Paris Tours for questions about your visit.",
};

export default function ContactPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Let’s talk about your visit</h1>
        <p className="mt-3 text-zinc-600">Questions about your visit or accessibility? Get in touch. To choose a tour and a date, use the booking page.</p>
        <p className="mt-2 text-zinc-700">
          Reach us at{" "}
          <a className="font-semibold text-zinc-900 underline decoration-amber-300 underline-offset-4" href="mailto:info@realparis.tours">
            info@realparis.tours
          </a>
          .
        </p>
        <Suspense>
          <TourEnquiry />
        </Suspense>
      </div>
    </section>
  );
}
