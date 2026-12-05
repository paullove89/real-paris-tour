import type { ReactNode } from "react";

export const guideApi = `${process.env.NEXT_PUBLIC_BASE_PATH?.trim().replace(/\/$/, "") ?? ""}/api/v1/guide-profiles`;
export const consentVersion = "1";
export const field = "mt-2 block w-full rounded-xl border border-zinc-400 bg-white p-3 text-zinc-950 focus-visible:outline-2 focus-visible:outline-offset-2";
export const button = "inline-flex rounded-full bg-zinc-950 px-5 py-3 font-semibold text-white hover:bg-zinc-700 disabled:opacity-50";
export const subtitle = "mt-4 max-w-2xl text-lg leading-relaxed text-zinc-700";
export const link = "font-semibold text-zinc-950 underline decoration-amber-400 underline-offset-4";

export function GuidePage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <p className="mb-3 text-sm font-bold uppercase tracking-widest text-zinc-600">Real Paris Tours</p>
      <h1 className="text-4xl font-bold tracking-tight text-zinc-950 sm:text-5xl">{title}</h1>
      {children}
    </section>
  );
}

export async function guideRequest<T>(path = "", init?: RequestInit): Promise<T> {
  const res = await fetch(guideApi + path, { ...init, cache: "no-store" });
  if (!res.headers.get("content-type")?.includes("application/json")) throw Error("Guide profiles aren't open right now.");
  const result = await res.json();
  if (!res.ok) throw Error(result.error?.message ?? "We couldn’t complete that request.");
  if (!("data" in result)) throw Error("Invalid response. Please try again later.");
  return result.data as T;
}

export const publicationDetails = "Only your display name, guiding languages and bio would be shown. Your email stays private. You can change your mind at any time using your management key.";
