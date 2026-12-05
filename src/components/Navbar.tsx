import Link from "next/link";
import { BrandArt } from "@/components/BrandArt";
import { MobileMenu } from "@/components/MobileMenu";

const storyLinks = [
  { href: "/why-book-direct", label: "Why book direct" },
  { href: "/about", label: "Meet the founder" },
  { href: "/guides", label: "Meet the guides" },
];

const otherLinks = [
  { href: "/tours", label: "Tours" },
  { href: "/merch", label: "Merch" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="relative z-50 border-b-2 border-zinc-300 bg-[#f6eedb] lg:sticky lg:top-0">
      <a href="#main-content" className="sr-only z-20 rounded-lg bg-white px-4 py-3 text-zinc-900 focus:not-sr-only focus:absolute focus:left-2 focus:top-2">Skip to content</a>
      <div className="bg-[#263e2b] px-3 py-1.5 text-center text-sm font-semibold text-white" role="note">Work in progress. We’re not open yet.</div>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:gap-6 lg:px-8 lg:py-3">
        <Link href="/" aria-label="Real Paris Tours home" className="flex min-h-11 min-w-0 items-center gap-2 text-zinc-900 sm:gap-3">
          <BrandArt art="logo" decorative eager className="h-11 w-11 shrink-0 rounded-md sm:h-14 sm:w-14" />
          <span className="font-display whitespace-nowrap text-xl uppercase leading-none sm:text-2xl">Real Paris
            <span className="font-label mt-1.5 block text-[9px] font-medium tracking-wide text-[#305135] sm:text-[10px]">Rides · walks</span>
          </span>
        </Link>
        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/tours" className="inline-flex min-h-11 items-center rounded-full bg-[#305135] px-3.5 text-sm font-bold text-white hover:bg-[#243d28]">Tours</Link>
          <MobileMenu items={otherLinks.slice(1)} />
        </div>
        <nav className="hidden lg:block" aria-label="Main navigation">
          <ul className="flex flex-wrap items-center justify-end gap-x-1 gap-y-1">
            {[otherLinks[0], ...storyLinks, ...otherLinks.slice(1)].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center rounded-full px-3 font-semibold text-zinc-900 hover:bg-white/75">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <nav className="grid grid-cols-3 divide-x divide-[#cdbf98] border-t border-[#cdbf98] bg-[#eee4ca] px-1 lg:hidden" aria-label="About Real Paris Tours">
        {storyLinks.map(({href, label}) => (
          <Link key={href} href={href} className="flex min-h-11 items-center justify-center px-1 py-1.5 text-center text-[13px] leading-tight font-bold text-[#263e2b] hover:bg-white sm:text-base">{label}</Link>
        ))}
      </nav>
    </header>
  );
}
