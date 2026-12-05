import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Meet Paul Love | Real Paris Tours",
  description: "Paul Love, a professional drummer, producer and Paris guide, on touring with Bloom Twins and building a fairer tour company.",
};

const credits = [
  { title: "On the road", copy: "I played drums with Bloom Twins, opening for Duran Duran. We shared UK bills with Seal and a Tokyo bill with Chic featuring Nile Rodgers. I also played with SHELLS, who supported Charlie Puth.", href: "https://duranduran.com/tour-archive/", source: "Duran Duran tour archive" },
  { title: "On stage and at the desk", copy: "My work as a musician and live-sound engineer has taken me to London’s O2, the Arena di Verona and Tokyo’s Nippon Budokan.", href: "https://www.soundbetter.com/profiles/6259-paul-love", source: "My music credits" },
  { title: "In the studio", copy: "I mixed and played percussion on Georgi Kay’s main title for Residue and played percussion on SHELLS’s “Jailbird,” which appeared in Free Rein.", href: "https://www.qobuz.com/dk-en/album/head-full-of-lies-georgi-kay/0825646112449", source: "Residue recording credits" },
];

export default function AboutPage() {
  return (
    <section className="py-9 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-amber-900">Meet the founder</p>
        <h1 className="mt-2 max-w-3xl text-[clamp(2.4rem,9vw,4.2rem)] uppercase leading-[1.03]">I’m Paul. I started Real Paris Tours.</h1>
        <p className="mt-4 max-w-2xl text-xl leading-snug text-zinc-800">I’m a professional drummer and producer from Liverpool. While I was coming up in music, I paid the bills by guiding. I still play, teach and guide.</p>
        <a href="#music-credits" className="mt-2 inline-flex min-h-11 items-center font-semibold text-[#305135] underline decoration-[#9f9168] underline-offset-4">From London’s O2 to Tokyo’s Budokan <span aria-hidden="true" className="ml-1">↓</span></a>

        <div className="mt-7 max-w-3xl space-y-4 rounded-[1.5rem] border-2 border-zinc-300 bg-white/70 p-5 text-lg leading-7 text-zinc-700 sm:p-8">
          <h2 className="text-3xl uppercase leading-none">Why I built a tour company</h2>
          <p>Guiding taught me how much work goes into a good tour before anyone shows up. Someone has thought about the route, what the group can manage, where it’s safe to stop and which stories are worth telling. The person doing that work should have a say in how the tour runs and know what they’ll earn before they take it on.</p>
          <p>That’s why I started Real Paris Tours. I want to pay guides fairly, make the terms clear and let them bring their own ideas to the route. No asking for five stars to get another shift. If something goes wrong, I want to hear from the guest and the guide, and fix what we can.</p>
        </div>

        <section aria-labelledby="music-credits" className="mt-10 sm:mt-12">
          <p className="font-label text-[11px] uppercase text-amber-900">Before and between the tours</p>
          <h2 id="music-credits" className="mt-2 scroll-mt-24 text-4xl uppercase leading-none">A life in music</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {credits.map(({title, copy, href, source}) => (
              <article key={title} className="flex flex-col rounded-xl border border-zinc-300 bg-[#fff9eb] p-5">
                <h3 className="text-2xl leading-tight">{title}</h3>
                <p className="mt-2 grow text-lg leading-snug text-zinc-700">{copy}</p>
                <a className="mt-4 text-sm font-bold text-[#305135] underline underline-offset-4" href={href}>{source}</a>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-lg leading-7 text-zinc-700">Music and guiding have more in common than you’d think. You can know the material inside out, but you still have to listen to the people in front of you. That’s as true on a stage as it is beside the Canal Saint-Martin.</p>
          <a className="mt-3 inline-block min-h-11 py-2 font-semibold text-[#305135] underline underline-offset-4" href="https://youtube.com/playlist?list=PLTzdtZY_BdiA&si=FqKPRFn9li1eoQsC">Listen to my album <em>Entropy</em></a>
        </section>

        <p className="mt-8 max-w-3xl text-lg leading-7 text-zinc-700">I love the big landmarks, but I’m just as happy by the canals in the north-east. Some days you want to get your bearings and see the Eiffel Tower. Other days you want to know why there’s a round building at the end of the Bassin de la Villette. There’s room for both.</p>
        <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
          <Link href="/tours" className="inline-flex min-h-11 items-center rounded-full bg-[#305135] px-5 py-2 font-bold text-white hover:bg-[#243d28]">Explore the tours</Link>
          <Link href="/guides" className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-5 py-2 font-bold hover:bg-white">Meet the guides</Link>
          <Link href="/why-book-direct" className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-5 py-2 font-bold hover:bg-white">Why book direct?</Link>
        </div>
      </div>
    </section>
  );
}
