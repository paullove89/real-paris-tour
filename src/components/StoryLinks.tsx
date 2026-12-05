import Link from "next/link";

const stories = [
  { title: "Why book direct?", href: "/why-book-direct", copy: "Who runs your tour, where your money goes, and why we don’t chase five-star reviews." },
  { title: "Meet the founder", href: "/about", copy: "Paul’s route from the drum kit to the bike lane, and why he started Real Paris Tours." },
  { title: "Meet the guides", href: "/guides", copy: "Different people, different routes, and their own ways of showing you the city." },
];

export function StoryLinks() {
  return (
    <section aria-labelledby="rpt-story" className="border-b-2 border-zinc-300 bg-[#f5edd6]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <h2 id="rpt-story" className="text-3xl uppercase leading-none sm:text-4xl">Who’s showing you Paris?</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-3 sm:gap-4">
          {stories.map(({title, href, copy}) => (
            <li key={href}>
              <Link href={href} className="group grid h-full grid-cols-[1fr_auto] items-start gap-x-3 rounded-xl border border-[#cdbf98] bg-[#fffaf0] px-4 py-3 hover:border-[#305135] sm:p-5">
                <span className="text-lg font-bold text-[#263e2b] group-hover:underline">{title}</span>
                <span aria-hidden="true" className="text-[#305135]">→</span>
                <span className="col-start-1 mt-1 text-[15px] leading-snug text-zinc-700 sm:text-base">{copy}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
