import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BrandArt } from "@/components/BrandArt";
import { PidgePostcards } from "./pidge-postcards";
import { withBasePath } from "@/data/site";

export const metadata: Metadata = {
  title: "Merch preview | Real Paris Tours",
  description: "A first look at Pidge Plush, the Pidgerina ocarina and the Powered by Croissants tee.",
};

const ideas = [
  { name: "Pidge Plush", type: "Plush in development", copy: "A soft version of our grumpy Parisian pigeon, with his lopsided beret and the croissant he refuses to share.", art: "pidge", colour: "#dbccb0" },
  { name: "Pidgerina", type: "Ocarina in development", copy: "A little ocarina in the shape of Pidge. We’re working on how he’ll sound.", art: "music", colour: "#dbc9e4" },
] as const;

export default function MerchPage() {
  return (
    <section className="py-9 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-[11px] uppercase text-amber-900">Merch preview · Not on sale yet</p>
        <h1 className="mt-2 text-[clamp(2.75rem,10vw,4.25rem)] uppercase leading-none">Pidge has merch ideas.</h1>
        <p className="mt-4 max-w-2xl text-xl leading-snug text-zinc-700">One very Parisian pigeon, his croissant and a few things we’re making.</p>

        <article className="mt-7 grid overflow-hidden rounded-[1.5rem] border-2 border-zinc-300 bg-[#fff9eb] md:grid-cols-[1.1fr_1fr]">
          <div role="img" aria-label="Concept mock-up of a cream T-shirt with a picture of Pidge and the words Powered by Croissants" className="relative grid min-h-60 place-items-center bg-[#e6d9bb] md:min-h-80">
            <div className="relative h-60 w-64 max-w-full sm:h-72 sm:w-76">
              <svg viewBox="0 0 300 280" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d="M111 23 84 30 18 61 39 118 74 105 74 256 226 256 226 105 261 118 282 61 216 30 189 23C181 45 119 45 111 23Z" fill="#fcf5dd" stroke="#998766" strokeWidth="2" />
                <path d="M110 24c10 29 70 29 80 0m-117 221h153" fill="none" stroke="#c6b591" strokeWidth="2" />
              </svg>
              <Image
                src={withBasePath("/brand/merch-powered-by-croissants.svg")}
                alt=""
                width={600}
                height={460}
                unoptimized
                className="absolute inset-x-0 top-[30%] mx-auto h-auto w-[43%]"
              />
            </div>
          </div>
          <div className="self-center p-5 sm:p-8">
            <p className="font-label text-[10px] uppercase text-amber-900">T-shirt concept</p>
            <h2 className="mt-2 text-3xl uppercase leading-none sm:text-4xl">Powered by Croissants</h2>
            <p className="mt-3 text-lg leading-7 text-zinc-700">Cream tee, forest-green lettering, a lilac badge and Pidge in his beret. The plan is to make it to order and let you add one to a tour booking so it could be ready when you arrive.</p>
            <span className="mt-4 inline-block rounded-full bg-[#eee3ca] px-3 py-1 text-sm font-bold text-[#263e2b]">Design preview</span>
          </div>
        </article>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {ideas.map((idea) => (
            <article key={idea.name} className="grid grid-cols-[90px_1fr] items-center gap-4 rounded-xl border border-zinc-300 bg-[#fff9eb] p-4 sm:grid-cols-[104px_1fr]">
              <div className="grid aspect-square place-items-center overflow-hidden rounded-lg" style={{ backgroundColor: idea.colour }}>
                {idea.art === "pidge" ? (
                  <Image src={withBasePath("/images/merch/pidge-plush-v5.webp")} alt="Original v5 plush render: green Pidge in his beret, clutching a lilac croissant in his beak" width={800} height={800} className="h-full w-full object-contain" unoptimized />
                ) : (
                  <svg viewBox="0 0 64 64" aria-hidden="true" className="h-14 w-14 text-[#583c69]">
                    <path d="M25 42V18l24-6v24M25 25l24-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                    <ellipse cx="19" cy="44" rx="8" ry="5" transform="rotate(-18 19 44)" fill="currentColor" />
                    <ellipse cx="43" cy="38" rx="8" ry="5" transform="rotate(-18 43 38)" fill="currentColor" />
                  </svg>
                )}
              </div>
              <div>
                <p className="font-label text-[9px] uppercase text-amber-900">{idea.type}</p>
                <h2 className="mt-1 text-xl leading-tight">{idea.name}</h2>
                <p className="mt-1 leading-snug text-zinc-700">{idea.copy}</p>
              </div>
            </article>
          ))}
        </div>
        <PidgePostcards />

        <article className="mt-4 rounded-[1.5rem] border border-zinc-300 bg-[#fff9eb] p-5 sm:p-7">
          <p className="font-label text-[10px] uppercase text-amber-900">Three-sticker sheet</p>
          <h2 className="mt-1 text-2xl">Pidge stickers</h2>
          <p className="mt-2 text-zinc-700">One grumpy pigeon, one 19e badge and one warning about his croissant.</p>
          <ul className="mt-4 grid grid-cols-2 items-center gap-3 rounded-xl bg-[#e8d9ef] p-4 sm:grid-cols-3 sm:gap-6 sm:p-6">
            <li className="mx-auto w-full max-w-36 -rotate-6">
              <BrandArt art="pidge" className="h-auto w-full drop-shadow-[2px_0_0_white] drop-shadow-[-2px_0_0_white] drop-shadow-[0_3px_0_white]" />
            </li>
            <li className="mx-auto flex aspect-square w-full max-w-36 rotate-6 flex-col items-center justify-center rounded-full border-4 border-white bg-[#305135] p-2 text-center text-[#f1ead8] shadow">
              <span className="font-label text-[10px] uppercase">Pidge</span>
              <span className="font-display text-4xl leading-none sm:text-5xl">19e</span>
              <span className="font-label text-[10px] uppercase">Paris</span>
            </li>
            <li className="col-span-2 mx-auto w-full max-w-48 -rotate-3 rounded-2xl border-4 border-white bg-[#f1ead8] p-2 text-center font-display text-base font-bold uppercase leading-tight text-[#305135] shadow sm:col-span-1 sm:p-3 sm:text-xl">
              Ne touche pas<br />à mon croissant.
            </li>
          </ul>
        </article>
        <Link href="/tours" className="mt-6 inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-5 py-2 font-bold hover:bg-white">Back to the tours</Link>
      </div>
    </section>
  );
}
