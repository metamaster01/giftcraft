import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Heart, Sparkle, Star } from "@/components/landing/art";
import { BRAND, LEGAL } from "@/lib/site";

export type LegalSlug = "terms" | "privacy" | "refunds";

export type LegalTocItem = {
  id: string;
  label: string;
};

const POLICY_TABS: { slug: LegalSlug; label: string; href: string }[] = [
  { slug: "terms", label: "Terms of Service", href: "/terms" },
  { slug: "privacy", label: "Privacy Policy", href: "/privacy" },
  { slug: "refunds", label: "Refund Policy", href: "/refunds" },
];

const TINTS = {
  pink: {
    summaryBg: "bg-pink-soft",
    badgeText: "text-pink",
    numBg: "bg-pink text-white",
    activeTab: "bg-pink text-white shadow-pop-sm",
    dot: "bg-pink",
  },
  sky: {
    summaryBg: "bg-sky-soft",
    badgeText: "text-ink",
    numBg: "bg-sky text-ink",
    activeTab: "bg-sky text-ink shadow-pop-sm",
    dot: "bg-sky",
  },
  mint: {
    summaryBg: "bg-mint-soft",
    badgeText: "text-ink",
    numBg: "bg-mint text-ink",
    activeTab: "bg-mint text-ink shadow-pop-sm",
    dot: "bg-mint",
  },
} as const;

export function LegalShell({
  active,
  tint,
  eyebrow,
  titleBefore,
  titleHighlight,
  titleAfter,
  intro,
  shortVersion,
  toc,
  children,
  contactTitle = "Questions or need help?",
  contactNote,
  showGrievance = false,
}: {
  active: LegalSlug;
  tint: keyof typeof TINTS;
  eyebrow: string;
  titleBefore?: string;
  titleHighlight: string;
  titleAfter?: string;
  intro: string;
  shortVersion: ReactNode[];
  toc: LegalTocItem[];
  children: ReactNode;
  contactTitle?: string;
  contactNote: string;
  showGrievance?: boolean;
}) {
  const theme = TINTS[tint];
  const whatsappUrl = LEGAL.whatsapp ? `https://wa.me/${LEGAL.whatsapp}` : null;

  return (
    <>
      <Header />

      <main className="relative overflow-x-clip pb-24">
        {/* dotted hero backdrop */}
        <div
          className="dots pointer-events-none absolute inset-x-0 top-0 -z-10 h-[28rem]"
          style={{ maskImage: "linear-gradient(to bottom, black 45%, transparent)" }}
        />

        {/* Hero header */}
        <section className="relative mx-auto max-w-5xl px-5 pt-10 sm:pt-14">
          <Star
            color="var(--color-sun)"
            className="pointer-events-none absolute right-6 top-8 hidden w-11 rotate-12 animate-twinkle sm:block"
          />
          <Sparkle
            color="var(--color-white)"
            className="pointer-events-none absolute right-24 top-24 hidden w-8 animate-float sm:block"
          />
          <Heart
            color="var(--color-pink)"
            className="pointer-events-none absolute left-4 top-28 hidden w-8 -rotate-12 animate-bob lg:block"
          />

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border-[3px] border-ink bg-white px-4 py-1.5 font-display text-sm font-bold shadow-pop-sm transition hover:-translate-y-0.5 hover:bg-sun-soft"
            >
              <span aria-hidden="true">←</span> Home
            </Link>
            <span className="inline-flex items-center gap-2 rounded-full border-[3px] border-ink bg-sun-soft px-4 py-1.5 font-display text-sm font-bold">
              {eyebrow}
              <span className="opacity-40" aria-hidden="true">•</span>
              Updated {LEGAL.lastUpdated}
            </span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold sm:text-5xl lg:text-6xl">
            {titleBefore}
            <span className="marker">{titleHighlight}</span>
            {titleAfter}
          </h1>

          <p className="mt-4 max-w-2xl text-lg text-ink-soft sm:text-xl">{intro}</p>

          {/* Policy switcher tabs */}
          <nav
            aria-label="Legal documents"
            className="mt-8 flex flex-wrap gap-3"
          >
            {POLICY_TABS.map((tab) => {
              const isActive = tab.slug === active;
              return (
                <Link
                  key={tab.slug}
                  href={tab.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded-full border-[3px] border-ink px-5 py-2 font-display text-base font-bold transition ${
                    isActive
                      ? theme.activeTab
                      : "bg-white text-ink hover:-translate-y-0.5 hover:bg-sun-soft"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>
        </section>

        {/* Short version (TL;DR) */}
        <section className="mx-auto mt-10 max-w-5xl px-5" aria-labelledby="short-version-heading">
          <div className={`card-pop p-6 sm:p-8 ${theme.summaryBg}`}>
            <p className={`font-hand text-3xl font-bold leading-none ${theme.badgeText}`}>
              the short version
            </p>
            <h2 id="short-version-heading" className="mt-2 text-2xl font-extrabold sm:text-3xl">
              Here&apos;s what matters most
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {shortVersion.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-white/90 px-4 py-3 text-[0.98rem] font-semibold text-ink"
                >
                  <span
                    className={`mt-1.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-ink ${theme.numBg} text-xs font-extrabold`}
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span className="leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Content layout with responsive TOC */}
        <div className="mx-auto mt-10 grid max-w-5xl gap-8 px-5 lg:grid-cols-[240px_1fr] lg:items-start">
          {/* Mobile collapsible quick jump */}
          <details className="card-pop rounded-3xl lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-display text-lg font-bold marker:hidden [&::-webkit-details-marker]:hidden">
              <span>Jump to a section</span>
              <span
                className="grid size-8 shrink-0 place-items-center rounded-full border-2 border-ink bg-sun-soft text-sm"
                aria-hidden="true"
              >
                ↓
              </span>
            </summary>
            <nav aria-label="On this page" className="border-t-2 border-ink/15 px-5 py-3">
              <ol className="space-y-2">
                {toc.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 py-1 text-sm font-semibold text-ink-soft hover:text-ink hover:underline"
                    >
                      <span className="font-display font-bold text-ink">{idx + 1}.</span>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>

          {/* Desktop sticky sidebar TOC */}
          <aside className="hidden lg:sticky lg:top-24 lg:block">
            <nav aria-label="On this page" className="card-pop rounded-3xl p-5">
              <p className="font-hand text-2xl font-bold text-pink">on this page</p>
              <ol className="mt-3 space-y-1.5">
                {toc.map((item, idx) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 rounded-xl px-2.5 py-1.5 text-sm font-semibold text-ink-soft transition hover:bg-sun-soft hover:text-ink"
                    >
                      <span className="font-display text-xs font-extrabold text-ink/70">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-snug">{item.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          {/* Main legal body */}
          <div className="min-w-0 space-y-6">
            <div className="flex items-center gap-3 px-1">
              <span className={`inline-block size-3 rounded-full border-2 border-ink ${theme.dot}`} aria-hidden="true" />
              <p className="font-hand text-3xl font-bold leading-none text-ink">the full version</p>
            </div>

            {children}

            {/* Contact card */}
            <section
              id="contact"
              className="card-pop scroll-mt-28 bg-sun-soft p-6 sm:p-8"
              aria-labelledby="contact-heading"
            >
              <p className="font-hand text-3xl font-bold leading-none text-pink">say hello</p>
              <h2 id="contact-heading" className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {contactTitle}
              </h2>
              <p className="mt-2 max-w-prose text-ink-soft">{contactNote}</p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border-2 border-ink bg-white p-4">
                  <p className="font-display text-xs font-bold tracking-wide text-ink-soft uppercase">Email</p>
                  <a
                    href={`mailto:${LEGAL.email}`}
                    className="mt-1 block break-all font-display text-lg font-bold text-ink underline decoration-pink decoration-2 underline-offset-4 hover:text-pink"
                  >
                    {LEGAL.email}
                  </a>
                </div>

                <div className="rounded-2xl border-2 border-ink bg-white p-4">
                  <p className="font-display text-xs font-bold tracking-wide text-ink-soft uppercase">
                    Phone &amp; WhatsApp
                  </p>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-display text-lg font-bold text-ink underline decoration-mint decoration-2 underline-offset-4 hover:text-pink"
                    >
                      {LEGAL.phone}
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-lg font-bold text-ink">{LEGAL.phone}</p>
                  )}
                </div>

                {showGrievance && (
                  <div className="rounded-2xl border-2 border-ink bg-white p-4 sm:col-span-2">
                    <p className="font-display text-xs font-bold tracking-wide text-ink-soft uppercase">
                      Grievance Officer
                    </p>
                    <p className="mt-1 font-display text-lg font-bold text-ink">{LEGAL.grievanceOfficer}</p>
                    <p className="text-sm text-ink-soft">
                      {LEGAL.legalName}, {LEGAL.address}. We acknowledge complaints within 24 hours and aim to resolve
                      them within 15 days.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/#occasions" className="btn btn-pink btn-sm">
                  Create a gift →
                </Link>
                <Link href="/" className="btn btn-white btn-sm">
                  Back to {BRAND.name}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export function LegalSection({
  id,
  number,
  title,
  tint = "pink",
  children,
}: {
  id: string;
  number: number;
  title: string;
  tint?: keyof typeof TINTS;
  children: ReactNode;
}) {
  const numStyle = TINTS[tint].numBg;
  return (
    <section
      id={id}
      className="card-pop scroll-mt-28 rounded-3xl p-6 sm:p-7"
      aria-labelledby={`${id}-heading`}
    >
      <div className="flex items-start gap-3.5">
        <span
          className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-xl border-2 border-ink font-display text-base font-extrabold shadow-pop-sm ${numStyle}`}
          aria-hidden="true"
        >
          {number}
        </span>
        <h2 id={`${id}-heading`} className="text-2xl font-extrabold leading-tight sm:text-[1.65rem]">
          {title}
        </h2>
      </div>
      <div className="mt-4 space-y-3 text-[1rem] leading-relaxed text-ink-soft">{children}</div>
    </section>
  );
}

export function LegalList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2 pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-2.5">
          <span className="mt-2 size-2 shrink-0 rounded-full bg-pink" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function PolicyLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-bold text-ink underline decoration-pink decoration-2 underline-offset-4 transition hover:text-pink"
    >
      {children}
    </Link>
  );
}
