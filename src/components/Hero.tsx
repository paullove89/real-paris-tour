import Link from "next/link";
import { BrandArt } from "@/components/BrandArt";

export function Hero() {
  return (
    <section className="overflow-hidden border-b-2 border-zinc-300 bg-[linear-gradient(145deg,_#f7efdb_0%,_#efe4c4_54%,_#d7c4e0_100%)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.4fr_0.9fr] lg:px-8 lg:py-20">
        <div>
          <p className="font-label inline-flex rotate-[-2deg] rounded-full border border-zinc-300 bg-white/70 px-3 py-1 text-[11px] uppercase text-zinc-700">
            Paris by bike and on foot
          </p>
          <h1 className="font-display mt-6 max-w-4xl text-6xl uppercase leading-[0.92] text-zinc-900 sm:text-7xl lg:text-8xl">
            See the landmarks.
            <span className="block text-[#6a4e7c]">Get to know the city.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-7 text-zinc-700 sm:text-xl">
            Ride the Seine past the Paris you recognise, or walk through the neighbourhoods we come back to ourselves. Local guides, good stories and time to stop and ask questions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/tours"
              className="font-label inline-flex rounded-full bg-zinc-900 px-5 py-3 text-sm uppercase text-white shadow-[0_10px_24px_rgba(48,81,53,0.24)] transition hover:bg-zinc-700"
            >
              Explore the tours
            </Link>
            <Link
              href="/contact"
              className="font-label inline-flex rounded-full border-2 border-amber-300 bg-white/75 px-5 py-3 text-sm uppercase text-amber-900 transition hover:bg-amber-50"
            >
              Ask us a question
            </Link>
          </div>
          <div className="mt-10 grid gap-3 sm:grid-cols-3">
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
        <div className="relative">
          <div className="overflow-hidden rounded-[2rem] border-2 border-[#305135] bg-[#f1ead8] shadow-[0_18px_40px_rgba(36,71,44,0.2)]">
            <BrandArt art="logo" eager className="mx-auto h-auto w-full max-w-[420px] p-4" />
            <div className="bg-[#305135] px-6 py-5 text-white">
              <p className="font-label text-[10px] uppercase text-white/75">A local point of view</p>
              <p className="mt-2 text-lg leading-6">Meet Pidge. Parisian. Opinionated. Very protective of his croissant.</p>
              <p className="mt-4 border-t border-white/20 pt-4 text-sm leading-6 text-white/90">On a first visit? Start with the morning bike ride. Ready to slow down? Pick a neighbourhood and go on foot.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
