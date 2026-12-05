"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export function MobileMenu({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const control = useRef<HTMLButtonElement>(null);

  return (
    <div className="relative lg:hidden" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        control.current?.focus();
      }
    }}>
      <button
        ref={control}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu-links"
        onClick={() => setOpen(!open)}
        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-zinc-300 px-4 text-sm font-bold text-zinc-900 hover:bg-white"
      >
        <span aria-hidden="true" className="text-lg leading-none">{open ? "×" : "☰"}</span>
        Menu
      </button>
      <nav
        id="mobile-menu-links"
        aria-label="More pages"
        hidden={!open}
        className="absolute right-0 top-full z-10 mt-2 w-52 max-w-[calc(100vw-2rem)] rounded-xl border border-zinc-300 bg-[#fff9eb] p-1 shadow-xl"
      >
        {items.map((item) => (
          <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
            className="flex min-h-11 items-center rounded-lg px-4 text-base font-semibold hover:bg-[#efe5ca]">
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
