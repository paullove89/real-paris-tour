import Link from "next/link";

export function GuideSpotlight() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border-2 border-zinc-300 bg-white/70 p-6 lg:p-8">
          <p className="font-label text-[11px] uppercase text-amber-700">Why we do it differently</p>
          <h2 className="mt-2 max-w-4xl text-4xl uppercase sm:text-5xl leading-none text-zinc-900">
            A better tour starts with the guide
          </h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
            <div className="space-y-4 text-lg leading-7 text-zinc-700">
              <p>Real Paris Tours was started by Paul Love, a musician and working guide. We’re building the tour company we’d want to guide for: clear rates, a say in how routes are run and no chasing five-star reviews to get another shift.</p>
              <p>For guests, that means a guide who can get on with the good bit: showing you what they know, listening to your questions and making time for the things you notice.</p>
              <Link href="/about" className="inline-block font-semibold underline decoration-amber-400 underline-offset-4">Meet Paul, the founder</Link>
            </div>
            <div className="grid gap-3">
              <div className="rounded-[1.5rem] border-2 border-zinc-300 bg-[#f4edda] p-4">
                <p className="font-label text-[10px] uppercase text-zinc-500">Structure</p>
                <p className="mt-2 text-xl font-semibold uppercase text-zinc-900">Rates agreed upfront</p>
              </div>
              <div className="rounded-[1.5rem] border-2 border-zinc-300 bg-[#d9c5e3] p-4">
                <p className="font-label text-[10px] uppercase text-zinc-500">Model</p>
                <p className="mt-2 text-xl font-semibold uppercase text-zinc-900">Guides shape the routes</p>
              </div>
              <div className="rounded-[1.5rem] border-2 border-zinc-300 bg-[#e6efd8] p-4">
                <p className="font-label text-[10px] uppercase text-zinc-500">Practice</p>
                <p className="mt-2 text-xl font-semibold uppercase text-zinc-900">Honest feedback welcome</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
