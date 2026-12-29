"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND, NAV } from "@/lib/site";
import { LogoMark } from "./art";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-3 z-50 px-4">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border-[3px] border-ink bg-white/95 py-2 pl-4 pr-2 shadow-pop-sm backdrop-blur">
        <Link href="/" className="flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight" onClick={() => setOpen(false)}>
          <LogoMark className="size-9" />
          {BRAND.name}
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-4 py-2 font-display text-lg font-semibold transition hover:bg-sun-soft">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/#occasions" className="btn btn-pink btn-sm">
            <span className="sm:hidden">Create</span>
            <span className="hidden sm:inline">Create a gift</span>
          </Link>
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full border-[3px] border-ink bg-sun-soft md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
              {open ? (
                <path d="M5 5 L19 19 M19 5 L5 19" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              ) : (
                <path d="M4 7 H20 M4 12 H20 M4 17 H20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav className="card-pop mx-auto mt-3 flex max-w-6xl flex-col p-2 md:hidden" aria-label="Mobile">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-display text-xl font-bold hover:bg-sun-soft"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
