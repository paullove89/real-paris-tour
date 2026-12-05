import Link from "next/link";
import { getPrimaryBookingUrl } from "@/data/booking";
import { BrandArt } from "@/components/BrandArt";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/about", label: "About" },
  { href: "/guides", label: "Meet our guides" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: getPrimaryBookingUrl(), label: "Enquire" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-zinc-300 bg-[#f6eedb]/95 backdrop-blur">
      <div className="bg-[#263e2b] px-4 py-2 text-center text-sm font-semibold text-white" role="note">Work in progress. We’re not open yet.</div>
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Real Paris Tours — home" className="flex shrink-0 items-center gap-3 text-zinc-900">
          <BrandArt art="logo" decorative eager className="h-16 w-16 rounded-lg sm:h-20 sm:w-20" />
          <span className="font-display text-2xl uppercase leading-none">
            Real Paris
            <span className="font-label mt-2 block text-[10px] font-medium tracking-wide text-[#305135]">Rides · walks</span>
          </span>
        </Link>
        <ul className="font-label flex flex-wrap items-center gap-0 text-[11px] font-medium uppercase text-zinc-700 sm:gap-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex rounded-full border border-transparent px-2 py-1.5 transition hover:border-zinc-300 hover:bg-white/70 hover:text-zinc-950 sm:px-3"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
