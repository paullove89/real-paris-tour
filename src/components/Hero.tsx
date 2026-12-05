import Link from "next/link";
import { BrandArt } from "@/components/BrandArt";

export function Hero() {
  return (
    <section className="overflow-hidden border-b-2 border-zinc-300 bg-[linear-gradient(145deg,_#f7efdb_0%,_#efe4c4_54%,_#d7c4e0_100%)]">
      <div className="mx-auto grid max-w-6xl gap-7 px-4 py-8 sm:gap-10 sm:px-6 sm:py-12 lg:grid-cols-[1.4fr_0.9fr] lg:px-8 lg:py-16">
        <div>
          <p className="font-label inline-flex rotate-[-2deg] rounded-full border border-zinc-300 bg-white/70 px-3 py-1 text-[11px] uppercase text-zinc-700">
            Paris by bike and on foot
          </p>
          <h1 className="font-display mt-4 max-w-4xl text-[clamp(2.625rem,10vw,3.8rem)] uppercase leading-[0.96] text-zinc-900 sm:text-7xl lg:text-8xl">
            See the landmarks.
            <span className="block text-[#6a4e7c]">Get to know the city.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-6 sm:leading-7 text-zinc-700 sm:text-xl">
            Ride the Seine past the Paris you recognise, or walk through the neighbourhoods we come back to ourselves. Local guides, good stories and time to stop and ask questions.
          </p>
          <div className="mt-5 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
            <Link
              href="/tours"
              className="font-label inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm uppercase text-white shadow-[0_10px_24px_rgba(48,81,53,0.24)] transition hover:bg-zinc-700"
            >
              Explore the tours
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center rounded-full px-3 text-base font-bold text-[#305135] underline decoration-[#9f9168] underline-offset-4 transition hover:bg-white/65 sm:px-5"
            >
              Ask us a question
            </Link>
          </div>
          <div className="mt-8 hidden gap-3 md:grid md:grid-cols-3">
            <div className="rounded-[1.5rem] border-2 border-zinc-300 bg-white/65 p-4">
              <p className="font-label text-[10px] uppercase text-zinc-500">Format</p>
              <p className="font-display mt-2 text-2xl uppercase text-zinc-900">Bikes and walks</p>
            </div>
            <div className="rounded-[1.5rem] border-2 border-zinc-300 bg-white/65 p-4">
              <p className="font-label text-[10px] uppercase text-zinc-500">Groups</p>
              <p className="font-display mt-2 text-2xl uppercase text-zinc-900">Room for questions</p>
            </div>
            <div className="rounded-[1.5rem] border-2 border-zinc-300 bg-white/65 p-4">
              <p className="font-label text-[10px] uppercase text-zinc-500">Style</p>
              <p className="font-display mt-2 text-2xl uppercase text-zinc-900">Local point of view</p>
            </div>
          </div>
        </div>
        <aside aria-labelledby="meet-pidge" className="self-center rounded-[1.4rem] border-2 border-[#305135] bg-[#305135] p-4 text-white shadow-[0_12px_30px_rgba(36,71,44,0.15)] sm:rounded-[2rem] sm:p-6">
          <div className="grid grid-cols-[76px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[112px_minmax(0,1fr)] sm:gap-5 lg:grid-cols-1 lg:justify-items-center lg:gap-5 lg:text-center">
            <div className="flex aspect-square w-full max-w-[190px] items-center justify-center rounded-full border-2 border-[#dec9e4] bg-[#f7efdb] p-[9%]">
              <BrandArt art="pidge" eager className="h-auto w-full object-contain" />
            </div>
            <div>
              <p className="font-label text-[10px] uppercase tracking-wide text-white/85">The mascot</p>
              <h2 id="meet-pidge" className="font-display mt-1 text-[1.7rem] uppercase leading-none sm:text-4xl">Meet Pidge</h2>
              <p className="mt-1.5 text-base leading-tight sm:mt-2 sm:text-lg sm:leading-6">Parisian. Opinionated. Very protective of his croissant.</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
