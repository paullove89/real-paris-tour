import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Why Book Direct? | Real Paris Tours",
  description: "Independent Paris tours, honest reviews, transparent bookings and fairer conditions for local guides.",
};

const reasons = [
  {
    title: "More of your money goes to the people doing the work.",
    copy: "Online marketplaces charge operators for distribution and access to their audiences. Those costs have to come from somewhere: the price of your tour, the operator’s margin or the resources available to pay guides and improve experiences. We would rather invest in the people who make your visit memorable.",
  },
  {
    title: "Know who you're actually booking with.",
    copy: "The website where you buy a tour is not necessarily the company that runs it. The same experience can appear on several different marketplaces. In our experience as guides, guests sometimes arrive believing they have booked with a different company. When you book directly with Real Paris Tours, you know who is responsible for your experience.",
  },
  {
    title: "We value feedback, not five-star ratings.",
    copy: "In our previous work as guides, we experienced a system in which future assignments depended on how many five-star reviews we collected. We were also told not to share review links when a tour had gone badly. Even genuine reviews can give a misleading impression when only happy guests are encouraged to leave them. We want to hear from every guest, whether their experience was wonderful, disappointing or somewhere in between.",
  },
  {
    title: "When something goes wrong, we learn from it.",
    copy: "A late start, an unclear meeting point or a badly planned route may reflect a problem with the way a tour is organised, not the person leading it. We take complaints seriously, listen to guests and guides, and look for the underlying cause. Our approach is to improve our systems rather than automatically blame the guide. Serious safety or conduct concerns are addressed fairly and appropriately.",
  },
  {
    title: "Guides should be free to guide.",
    copy: "A guide's livelihood should not depend on persuading guests to leave glowing reviews. We do not allocate work or award bonuses based on five-star review counts. Our approach is based on transparent rates, voluntary assignments and the freedom to work elsewhere. We want guides to focus on their guests, not on collecting stars.",
  },
  {
    title: "Good tours are not interchangeable products.",
    copy: "A marketplace makes it easy to compare prices, durations and ratings. But the qualities that make an excellent guide are harder to reduce to a search filter. We want our guides to share their own expertise, interests and perspectives rather than shape every experience around what an algorithm rewards.",
  },
  {
    title: "A direct relationship, from booking to goodbye.",
    copy: "Questions about accessibility, meeting points or which tour best suits your interests should reach the people who know the experience. Fewer intermediaries mean a more direct line of communication and clearer responsibility when something goes wrong.",
  },
  {
    title: "Independent businesses should stay independent.",
    copy: "Marketplaces can help small operators reach customers, but dependence on a distribution channel leaves a business exposed to changes in fees, rankings and rules. By building our own booking system and audience, we aim to remain accountable to guests and guides rather than dependent on a marketplace.",
  },
];

export default function WhyBookDirectPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-amber-700">Independent by choice</p>
        <h1 className="font-display mt-2 text-6xl uppercase leading-none text-zinc-900 sm:text-7xl">Why book direct?</h1>
        <p className="mt-6 max-w-3xl text-xl leading-7 text-zinc-700">
          You came to Paris to discover a city, meet people and have an experience worth remembering.
          We believe the people who create that experience should benefit from it.
        </p>
        <p className="mt-4 max-w-3xl text-lg leading-7 text-zinc-700">
          Platforms such as Viator and Airbnb Experiences make finding and comparing tours convenient.
          But the marketplace business model also creates incentives that do not always serve travellers,
          guides or independent operators. That is why we choose to build our business around direct bookings.
        </p>
        <div className="mt-10 space-y-4">
          {reasons.map((reason) => (
            <article key={reason.title} className="rounded-[2rem] border-2 border-zinc-300 bg-white/70 p-6">
              <h2 className="font-display text-3xl uppercase leading-none text-zinc-900">{reason.title}</h2>
              <p className="mt-4 text-lg leading-7 text-zinc-700">{reason.copy}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-[2rem] border-2 border-zinc-300 bg-[#23472c] p-8 text-white">
          <h2 className="font-display text-4xl uppercase leading-none">A better tour starts with a fairer business.</h2>
          <p className="mt-4 text-lg leading-7 text-white/90">Independent guides. Distinctive experiences. A direct relationship with the people who show you Paris.</p>
          <Link href="/tours" className="font-label mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm uppercase text-zinc-900 transition hover:bg-zinc-100">Explore our tours</Link>
        </div>
      </div>
    </section>
  );
}
