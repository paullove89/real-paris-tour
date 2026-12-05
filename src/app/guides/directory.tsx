"use client";
import { useEffect, useState } from "react";
import { guideRequest } from "./shared";

type Guide = { displayName: string; languages: string; bio: string };

export function GuideDirectory() {
  const [guides, setGuides] = useState<Guide[] | null>(null);
  const [unavailable, setUnavailable] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    guideRequest<Guide[]>("", { signal: controller.signal }).then(setGuides).catch(() => {
      if (!controller.signal.aborted) setUnavailable(true);
    });
    return () => controller.abort();
  }, []);
  if (unavailable || guides?.length === 0) return <p className="mt-8 rounded-2xl bg-zinc-100 p-6 text-zinc-800">There are no guide profiles to show yet. Guides choose whether to appear here.</p>;
  if (!guides) return <p className="mt-8 text-zinc-700" role="status">Loading guide profiles…</p>;
  return <ul className="mt-8 grid gap-5 md:grid-cols-2">{guides.map((guide, index) => (
    <li className="min-w-0 rounded-2xl border border-zinc-200 p-6 [overflow-wrap:anywhere]" key={index}>
      <h2 className="text-xl font-bold text-zinc-950">{guide.displayName}</h2>
      <p className="mt-2 text-sm text-zinc-700"><span className="font-semibold">Guides in: </span>{guide.languages}</p>
      {guide.bio && <p className="mt-3 whitespace-pre-line leading-relaxed text-zinc-700">{guide.bio}</p>}
    </li>
  ))}</ul>;
}
