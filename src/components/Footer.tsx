import Link from "next/link";
import { BrandArt } from "@/components/BrandArt";

export function Footer() {
  return (
    <footer className="border-t-2 border-zinc-300 bg-zinc-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 text-sm text-zinc-600 sm:px-6 lg:px-8">
        <div className="mb-4 flex items-center gap-5">
          <BrandArt art="pidge" className="h-auto w-28 shrink-0" />
          <div>
            <p className="font-display text-2xl uppercase text-zinc-800">Real Paris Tours</p>
            <p className="mt-1 text-base">Pidge lives here. The croissant is his.</p>
          </div>
        </div>
        <p className="max-w-xl text-base">Paris by bike and on foot, with local guides and stories worth stopping for.</p>
        <p>
          <a className="font-medium text-zinc-800 underline decoration-amber-300 underline-offset-4" href="mailto:info@realparis.tours">
            info@realparis.tours
          </a>
        </p>
        <p><Link href="/why-book-direct" className="font-medium text-zinc-800 underline decoration-amber-300 underline-offset-4">Why book direct?</Link></p>
        <p><Link href="/guides/register" className="font-medium text-zinc-800 underline decoration-amber-300 underline-offset-4">Register as a guide</Link></p>
        <p><Link href="/image-credits" className="font-medium text-zinc-800 underline decoration-amber-300 underline-offset-4">Photography & image credits</Link></p>
        <p className="font-label text-[11px] uppercase">© {new Date().getFullYear()} Real Paris Tours</p>
      </div>
    </footer>
  );
}
