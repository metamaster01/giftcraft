import type { Metadata } from "next";
import Link from "next/link";
import { CreateHeader } from "@/components/create/CreateHeader";
import { Mascot } from "@/components/birthday/Mascot";
import { Balloon, Cake, Star, Sparkle } from "@/components/landing/art";
import { PLANS } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pick a birthday template",
};

/**
 * Template gallery for birthdays. Add a template by adding an object here:
 * `status: "live"` makes its button work, anything else shows "coming soon".
 */
const TEMPLATES = [
  {
    id: "party",
    name: "The Party",
    vibe: "Bold & playful",
    text: "Pull a party popper, light the candles, pop balloons for reasons you love them, print your photos and open a handwritten letter.",
    moments: ["Party popper", "Candles", "Balloons", "Photos", "Letter", "Fireworks"],
    status: "live",
    href: "/create/birthday/make",
  },
  {
    id: "midnight",
    name: "Midnight Party",
    vibe: "Premium · extra pages",
    text: "The same party after dark: a cheer clip, a gift to shake open and cinematic transitions.",
    moments: ["Cheer clip", "Last gift", "Curtain reveal"],
    status: "soon",
    href: "#",
  },
] as const;

export default function BirthdayTemplatesPage() {
  const classic = PLANS[0];
  return (
    <>
      <CreateHeader
        right={
          <Link href="/#occasions" className="font-display text-base font-bold underline decoration-2 underline-offset-4">
            ← Occasions
          </Link>
        }
      />
      <main className="dots mx-auto max-w-5xl px-4 pt-10 pb-24">
        <p className="font-hand text-3xl text-pink">Step 1 of 3</p>
        <h1 className="mt-1 text-5xl font-extrabold sm:text-6xl">
          Pick a <span className="marker">birthday</span> template
        </h1>
        <p className="mt-3 max-w-xl text-lg text-ink-soft">
          You&apos;ll answer a few easy questions next. You can skip any page you don&apos;t want, and you see the whole gift
          before you pay.
        </p>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {TEMPLATES.map((t) => {
            const live = t.status === "live";
            return (
              <article key={t.id} className={`card-pop flex flex-col overflow-hidden ${live ? "" : "opacity-80"}`}>
                <div className="relative h-60 overflow-hidden border-b-[3px] border-ink bg-pink-soft">
                  <div className="dots absolute inset-0" />
                  <Balloon color="var(--color-sky)" className="absolute top-5 left-6 w-12 animate-float" />
                  <Balloon color="var(--color-sun)" className="absolute top-8 right-7 w-10 animate-float-slow" />
                  <Star className="absolute top-24 left-10 w-8 animate-twinkle" />
                  <Sparkle className="absolute right-12 bottom-24 w-7 animate-twinkle" />
                  <Cake lit={live} className="absolute bottom-3 left-8 h-44" />
                  <Mascot pose="cheer" className="absolute right-4 bottom-0 h-44 w-44" />
                  {!live ? (
                    <span className="absolute top-3 right-3 rotate-3 rounded-full border-[3px] border-ink bg-white px-3 py-1 font-display text-sm font-bold">
                      Coming soon
                    </span>
                  ) : null}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="font-display text-sm font-bold tracking-wide text-pink uppercase">{t.vibe}</p>
                  <h2 className="mt-1 text-3xl font-extrabold">{t.name}</h2>
                  <p className="mt-2 text-ink-soft">{t.text}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {t.moments.map((m) => (
                      <li key={m} className="rounded-full border-2 border-ink bg-sun-soft px-3 py-0.5 text-sm font-bold">
                        {m}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <p className="font-display text-2xl font-extrabold">
                      ₹{live ? classic.price : PLANS[1].price}
                      <span className="ml-1 text-base font-bold text-ink-soft">{live ? "Classic" : "Premium"}</span>
                    </p>
                    {live ? (
                      <Link href={t.href} className="btn btn-pink">
                        Use this one ➜
                      </Link>
                    ) : (
                      <span className="btn cursor-not-allowed bg-white text-ink/50 shadow-none">Soon</span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </main>
    </>
  );
}
