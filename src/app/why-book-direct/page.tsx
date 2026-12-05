import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Book Direct? | Real Paris Tours",
  description: "Independent Paris tours, open feedback, transparent bookings and fairer conditions for local guides.",
};

const reasons = [
  {
    "title": "More goes into the tour",
    "copy": "Marketplaces make tours easy to compare, but distribution fees come out of the money that pays for the experience. We’d rather put more of that money into local guides and the work of running a good tour."
  },
  {
    "title": "A straight answer before you book",
    "copy": "Ask us about the meeting point, how much walking is involved or what would suit your group. Your question goes to the people arranging the tour."
  },
  {
    "title": "No chasing five stars",
    "copy": "In previous guiding jobs, we saw future work tied to review counts and were sometimes told not to share the review link after a bad tour. Nobody should have to ask for praise to get another shift. We welcome feedback from every guest and don’t plan to assign work or pay bonuses based on five-star counts."
  },
  {
    "title": "Fix the problem, not the numbers",
    "copy": "If the meeting point was unclear or the route didn’t work, we listen to guests and guides and look for the cause. We won’t assume the guide is to blame. Safety or conduct concerns are taken seriously."
  },
  {
    "title": "Leave room for a guide’s own take",
    "copy": "A guide who knows a neighbourhood will notice things no standard script could cover. We want guides to bring their knowledge and interests to the route, agree the rate up front and choose which work to take."
  }
];

export default function WhyBookDirectPage() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-amber-700">Independent by choice</p>
        <h1 className="font-display mt-2 text-[clamp(2.6rem,9vw,4rem)] uppercase leading-[1.04] text-zinc-900 sm:text-7xl">Why book direct?</h1>
        <p className="mt-4 max-w-3xl text-xl leading-7 text-zinc-700">
          If you’ve ever booked a tour on one site and turned up looking for a different company, you’ll know why the distinction matters. Book directly and you know who’s running your tour, who to ask about the route and who’s responsible if something goes wrong.
        </p>
        <div className="mt-6 grid gap-3 sm:gap-4">
          {reasons.map((reason) => (
            <article key={reason.title} className="rounded-[2rem] border-2 border-zinc-300 bg-white/70 p-5 sm:p-6">
              <h2 className="font-display text-3xl uppercase leading-none text-zinc-900">{reason.title}</h2>
              <p className="mt-4 text-lg leading-7 text-zinc-700">{reason.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-[1.5rem] border-2 border-zinc-300 bg-[#23472c] p-5 sm:p-8 text-white">
          <h2 className="font-display text-4xl uppercase leading-none">See Paris with the people who know it.</h2>
          <p className="mt-4 text-lg leading-7 text-white/90">Browse the tours we’re preparing or ask us what would fit your visit.</p>
          <Link href="/tours" className="font-label mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm uppercase text-zinc-900 transition hover:bg-zinc-100">Explore our tours</Link>
        </div>
      </div>
    </section>
  );
}
