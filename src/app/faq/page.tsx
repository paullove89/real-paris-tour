import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ | Real Paris Tours",
  description: "Frequently asked questions about Real Paris Tours bookings and logistics.",
};

const faqs = [
  {
    "question": "How big are the groups?",
    "answer": "Group size depends on the route."
  },
  {
    "question": "Where do we meet?",
    "answer": "Once a tour is arranged, we’ll email the exact meeting point and how to get there."
  },
  {
    "question": "Can I arrange a private tour?",
    "answer": "Tell us your dates, group size, interests and time available. We’re planning outdoor itineraries around Paris and are happy to talk through ideas."
  },
  {
    "question": "Can I book now?",
    "answer": "Choose a tour to try the booking flow."
  },
  {
    "question": "What if my group has access needs?",
    "answer": "Tell us when you get in touch so we can talk through the route, pace, cobbles or steps before you decide."
  },
  {
    "question": "Will we go inside monuments?",
    "answer": "The tours we’re preparing are outdoors. Seeing Notre-Dame on a neighbourhood walk doesn’t include a cathedral visit."
  }
];

export default function FaqPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-900">Frequently Asked Questions</h1>
        <div className="mt-8 space-y-4">
          {faqs.map((faq) => (
            <article key={faq.question} className="rounded-xl border border-zinc-200 bg-white p-5">
              <h2 className="text-lg font-semibold text-zinc-900">{faq.question}</h2>
              <p className="mt-2 text-zinc-700">{faq.answer}</p>
              {faq.question === "Can I book now?" && <Link href="/tours/" className="mt-2 inline-flex min-h-11 items-center font-semibold underline">Browse tours</Link>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
