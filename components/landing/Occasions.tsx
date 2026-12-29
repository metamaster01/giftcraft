import { MORE_OCCASIONS, OCCASIONS, type Occasion } from "@/lib/site";
import { Balloon, Cake, PuzzleArt, RingBox, Sparkle, Star, Heart, c } from "./art";
import { Reveal } from "./Reveal";

const panel = { pink: "bg-pink-soft", sun: "bg-sun-soft", mint: "bg-mint-soft" } as const;

function OccasionArt({ id }: { id: string }) {
  switch (id) {
    case "birthday":
      return (
        <>
          <Cake lit className="mx-auto h-full w-auto" />
          <Balloon color={c.sky} className="absolute left-4 top-6 w-11 animate-float" />
          <Balloon color={c.sun} className="absolute right-5 top-10 w-9 animate-float-slow [animation-delay:-2s]" />
          <Star color={c.sun} className="absolute right-3 top-[64%] w-8 animate-wiggle" />
          <Sparkle color={c.white} className="absolute left-10 top-[60%] w-6 animate-twinkle" />
        </>
      );
    case "proposal":
      return (
        <>
          <RingBox className="mx-auto h-full w-auto" />
          <Heart color={c.pink} className="absolute left-6 top-8 w-9 animate-float" />
          <Heart color={c.grape} className="absolute right-7 top-[58%] w-8 animate-float-slow [animation-delay:-3s]" />
          <Sparkle color={c.white} className="absolute right-10 top-8 w-6 animate-twinkle" />
        </>
      );
    default:
      return (
        <>
          <PuzzleArt className="mx-auto h-full w-auto" />
          <Sparkle color={c.white} className="absolute right-8 top-8 w-7 animate-twinkle" />
          <Star color={c.sun} className="absolute left-7 top-[60%] w-8 animate-wiggle" />
        </>
      );
  }
}

function OccasionCard({ o }: { o: Occasion }) {
  const live = o.status === "live";
  return (
    <div className="card-pop flex h-full flex-col overflow-hidden">
      <div className={`${panel[o.tint]} relative border-b-[3px] border-ink px-4 pb-6 pt-10`}>
        {!live && (
          <span className="absolute right-4 top-4 z-10 rotate-3 rounded-full border-[3px] border-ink bg-white px-3 py-1 font-display text-sm font-bold shadow-pop-sm">
            Coming soon
          </span>
        )}
        {live && (
          <span className="absolute right-4 top-4 z-10 rotate-3 rounded-full border-[3px] border-ink bg-mint px-3 py-1 font-display text-sm font-bold shadow-pop-sm">
            Ready to make
          </span>
        )}
        {/* fixed height so all three cards line up, whatever the art's proportions */}
        <div className="relative h-56">
          <OccasionArt id={o.id} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-3xl font-extrabold">{o.name}</h3>
        <p className="mt-2 flex-1 text-ink-soft">{o.tagline}</p>
        {live ? (
          <a href={o.href} className="btn btn-pink mt-6 w-full">
            Make a {o.name.toLowerCase()} gift <span aria-hidden="true">→</span>
          </a>
        ) : (
          <span className="btn btn-white mt-6 w-full cursor-not-allowed opacity-60 shadow-none" aria-disabled="true">
            Coming soon
          </span>
        )}
      </div>
    </div>
  );
}

export function Occasions() {
  return (
    <section id="occasions" className="border-y-[3px] border-ink bg-sun-soft px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-hand text-3xl font-bold text-pink">what are we celebrating?</p>
          <h2 className="mt-1 text-4xl font-extrabold sm:text-5xl">Pick an occasion, pick a template</h2>
          <p className="mt-4 text-lg text-ink-soft">Each one is its own little experience with its own game to play.</p>
        </Reveal>

        <ul className="mt-14 grid gap-8 md:grid-cols-3">
          {OCCASIONS.map((o, i) => (
            <li key={o.id}>
              <Reveal delay={i * 0.12} className="h-full">
                <OccasionCard o={o} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-14 text-center">
          <p className="font-display text-xl font-bold">More on the way</p>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {MORE_OCCASIONS.map((m) => (
              <li
                key={m.label}
                className="rounded-full border-[3px] border-ink bg-white px-4 py-2 font-display text-lg font-bold shadow-pop-sm"
              >
                <span aria-hidden="true">{m.emoji}</span> {m.label}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
