import type { Metadata } from "next";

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
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-zinc-900">Tour enquiries</h2>
          <p className="mt-2 text-zinc-700">Email us with the tour you are interested in, your preferred dates and the number of guests. We will confirm availability directly.</p>
          <a href="mailto:info@realparis.tours?subject=Tour%20enquiry" className="mt-4 inline-flex rounded-lg bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700">Email us</a>
        </div>
      </div>
    </section>
  );
}
