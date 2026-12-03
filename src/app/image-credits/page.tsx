import type { Metadata } from "next";
import { SafeImage } from "@/components/SafeImage";
import { media } from "@/data/media";

export const metadata: Metadata = {
  title: "Photography & Image Credits | Real Paris Tours",
  description: "Sources, photographers, artists and reuse licences for the images on Real Paris Tours.",
};

export default function ImageCreditsPage() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-label text-sm uppercase text-zinc-600">The people behind the pictures</p>
        <h1 className="mt-3 text-5xl uppercase leading-none text-zinc-900 sm:text-6xl">Photography & image credits</h1>
        <p className="mt-5 max-w-3xl text-lg leading-7 text-zinc-700">
          Our collection brings together photographs of Paris and historical images. Each image below links to its source and stated reuse licence. Historical scenes are identified as such; they do not represent current conditions or guarantee that a work will be on display during a tour.
        </p>
        <div className="mt-10 space-y-6">
          {media.map((asset) => (
            <article id={asset.id} key={asset.id} className="scroll-mt-40 rounded-[2rem] border-2 border-zinc-300 bg-zinc-50 p-5 sm:grid sm:grid-cols-[200px_1fr] sm:gap-6">
              <SafeImage src={asset.thumbnail} alt={asset.alt} width={640} height={Math.round(640 * asset.height / asset.width)} className="h-auto max-h-56 w-full rounded-2xl object-contain" />
              <div className="mt-4 sm:mt-0">
                <h2 className="text-2xl font-semibold text-zinc-900">{asset.title}</h2>
                <p className="mt-2 text-base text-zinc-700">{asset.author}</p>
                <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-base">
                  <a href={asset.sourceUrl} className="underline decoration-amber-400 underline-offset-2">Original source & attribution</a>
                  <a href={asset.licenseUrl} className="underline decoration-amber-400 underline-offset-2">{asset.license}</a>
                </p>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{asset.changes}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
