import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Meet Paul Love | Real Paris Tours",
  description: "Paul Love is a working musician and Paris guide building fairer conditions for the people who show visitors around the city.",
};

export default function AboutPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-amber-800">A note from the founder</p>
        <h1 className="mt-2 text-5xl uppercase leading-none text-zinc-900 sm:text-6xl">I’m Paul. I started Real Paris Tours.</h1>
        <div className="mt-6 space-y-4 rounded-[2rem] border-2 border-zinc-300 bg-white/70 p-6 text-lg leading-7 text-zinc-700 sm:p-8">
          <p>I’m a musician from Liverpool. While I was coming up as a drummer, guiding paid the bills. I still play, teach and guide. The jobs have more in common than you’d think: you can know the material inside out, but you still have to listen to the people in front of you.</p>
          <p>Guiding taught me how much work goes into a good tour before anyone shows up. Someone has thought about the route, what the group can manage, where it’s safe to stop and which stories are worth telling. The person doing that work should have a say in how the tour runs and know what they’ll earn before they take it on.</p>
          <p>That’s why I started Real Paris Tours. I want to pay guides fairly, make the terms clear and let them bring their own ideas to the route. No asking for five stars to get another shift. If something goes wrong, I want to hear from the guest and the guide, and fix what we can.</p>
          <p>I love the big landmarks, but I’m just as happy by the canals in the north-east. Some days you want to get your bearings and see the Eiffel Tower. Other days you want to know why there’s a round building at the end of the Bassin de la Villette. There’s room for both.</p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/tours" className="font-label inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm uppercase text-white hover:bg-zinc-700">Explore the tours</Link>
          <Link href="/guides" className="font-label inline-flex rounded-full border border-zinc-300 px-5 py-3 text-sm uppercase hover:bg-zinc-100">Meet our guides</Link>
          <Link href="/why-book-direct" className="font-label inline-flex rounded-full border border-zinc-300 px-5 py-3 text-sm uppercase hover:bg-zinc-100">Why book direct?</Link>
        </div>
      </div>
    </section>
  );
}
