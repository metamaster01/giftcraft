import Link from "next/link";
import { BRAND, FOOTER_LINKS } from "@/lib/site";
import { LogoMark } from "./art";

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();
  return (
    <footer className="relative mt-8 bg-ink text-cream">
      {/* wavy top edge */}
      <svg viewBox="0 0 1440 48" preserveAspectRatio="none" className="absolute inset-x-0 -top-[47px] h-12 w-full" aria-hidden="true">
        <path
          d="M0 48 V24 C 120 0 240 0 360 24 S 600 48 720 24 S 960 0 1080 24 S 1320 48 1440 24 V48 Z"
          fill="var(--color-ink)"
        />
      </svg>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Link href="/" className="flex items-center gap-3 font-display text-3xl font-extrabold">
            {/* the logo's dark outline needs a light tile to sit on */}
            <span className="grid size-12 place-items-center rounded-2xl bg-cream">
              <LogoMark className="size-9" />
            </span>
            {BRAND.name}
          </Link>
          <p className="mt-3 max-w-xs text-cream/75">{BRAND.tagline}.</p>
        </div>

        {FOOTER_LINKS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h3 className="font-display text-xl font-bold text-sun">{col.title}</h3>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => {
                const isExternal = l.href.startsWith("mailto:") || l.href.startsWith("http");
                return (
                  <li key={l.label}>
                    {isExternal ? (
                      <a href={l.href} className="text-cream/80 underline-offset-4 transition hover:text-white hover:underline">
                        {l.label}
                      </a>
                    ) : (
                      <Link href={l.href} className="text-cream/80 underline-offset-4 transition hover:text-white hover:underline">
                        {l.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-sm text-cream/70">
          <span>
            © {year} {BRAND.name}. All rights reserved.
          </span>
          <span>Made with <span className="text-pink">♥</span> in India</span>
        </p>
      </div>
    </footer>
  );
}
