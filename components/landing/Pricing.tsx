import { PLANS } from "@/lib/site";
import { CheckIcon, Sparkle, Star, c } from "./art";
import { Reveal } from "./Reveal";

const head = { sun: "bg-sun", pink: "bg-pink text-white" } as const;
const button = { sun: "btn-sun", pink: "btn-pink" } as const;

export function Pricing() {
  return (
    <section id="pricing" className="overflow-x-clip border-y-[3px] border-ink bg-grape-soft px-5 py-24">
      <div className="mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-hand text-3xl font-bold text-pink">simple pricing</p>
          <h2 className="mt-1 text-4xl font-extrabold sm:text-5xl">One gift. One price. No surprises.</h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-lg text-ink-soft">
            You pay once, only after you&apos;ve previewed your gift. No subscription and no account.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {PLANS.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.12} className="h-full">
              <div className="card-pop relative flex h-full flex-col overflow-visible">
                {"badge" in p && (
                  <span className="absolute -top-4 right-6 z-10 inline-flex rotate-3 items-center gap-1 rounded-full border-[3px] border-ink bg-mint px-4 py-1 font-display text-base font-bold shadow-pop-sm">
                    <Sparkle color={c.white} className="size-4" /> {p.badge}
                  </span>
                )}
                <div className={`${head[p.tint]} rounded-t-[1.7rem] border-b-[3px] border-ink p-6`}>
                  <h3 className="text-3xl font-extrabold">{p.name}</h3>
                  <p className="mt-1 font-semibold opacity-90">{p.blurb}</p>
                  <p className="mt-4 flex items-end gap-2 font-display">
                    <span className="text-6xl font-extrabold leading-none">₹{p.price}</span>
                    <span className="pb-1 text-base font-bold opacity-90">per gift</span>
                  </p>
                </div>
                <ul className="flex-1 space-y-3 p-6">
                  {p.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-3 font-semibold">
                      <CheckIcon className="mt-0.5 size-6 shrink-0" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <div className="px-6 pb-6">
                  <a href="#occasions" className={`btn ${button[p.tint]} w-full`}>
                    {p.cta} <span aria-hidden="true">→</span>
                  </a>
                </div>
                {p.id === "premium" && <Star color={c.sun} className="absolute -bottom-7 -right-2 w-14 rotate-[12deg] animate-wiggle sm:-right-5" />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
