import { Balloon, Cloud, GiftBox, HandArrow, Heart, Sparkle, Star, c } from "./art";
import { HeroPhone } from "./HeroPhone";

const chips = ["No app, no login", "Preview before you pay", "From ₹150"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-x-clip pb-16 pt-10 sm:pt-16 lg:pb-32">
      <div
        className="dots pointer-events-none absolute inset-0 -z-10"
        style={{ maskImage: "linear-gradient(to bottom, black 40%, transparent)" }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        {/* copy */}
        <div className="text-center lg:text-left">
          <p className="inline-flex -rotate-2 items-center gap-2 rounded-full border-[3px] border-ink bg-white px-4 py-1.5 font-display text-base font-bold shadow-pop-sm">
            <span aria-hidden="true">✨</span> Interactive gifts, made in minutes
          </p>

          <h1 className="mt-6 text-[2.9rem] font-extrabold sm:text-6xl lg:text-[4.4rem]">
            Don&apos;t just send a text. Send a <span className="marker">surprise</span> they can play.
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg text-ink-soft sm:text-xl lg:mx-0">
            Light a candle, solve a puzzle, chase a cheeky No button. Add your photos, words and favourite song, then
            share it all as <strong className="text-ink">one link</strong>.
          </p>

          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a href="#occasions" className="btn btn-pink w-full text-xl sm:w-auto">
              Create a gift <span aria-hidden="true">→</span>
            </a>
            <a href="#how" className="btn btn-white w-full sm:w-auto">
              See how it works
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 lg:justify-start">
            {chips.map((t) => (
              <li key={t} className="flex items-center gap-2 font-bold">
                <span className="grid size-5 place-items-center rounded-full border-2 border-ink bg-mint text-[11px]" aria-hidden="true">
                  ✓
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* art */}
        <div className="relative mx-auto h-[600px] w-full max-w-[480px]">
          <div className="absolute left-1/2 top-3 -translate-x-1/2">
            <HeroPhone />
          </div>

          {/* floating decorations */}
          <Cloud color={c.white} className="absolute -left-6 top-24 w-28 animate-float-slow opacity-90" />
          <Cloud color={c.skySoft} className="absolute -right-4 bottom-40 w-24 animate-float [animation-delay:-3s]" />

          <Balloon color={c.sky} className="absolute left-0 top-6 w-14 animate-float sm:left-2 sm:w-16" />
          <Balloon color={c.grape} className="absolute right-0 top-2 w-14 animate-float-slow [animation-delay:-2s] sm:w-[4.5rem]" />
          <Balloon color={c.sun} className="absolute right-2 top-[42%] w-12 animate-float [animation-delay:-4s]" />

          <GiftBox className="absolute -left-2 bottom-6 w-28 animate-bob sm:left-0 sm:w-32" />
          <Star color={c.sun} className="absolute right-6 top-[34%] w-12 animate-wiggle" />
          <Heart color={c.pink} className="absolute left-1 top-[46%] w-10 animate-float [animation-delay:-1s]" />
          <Heart color={c.mint} className="absolute -bottom-1 left-[44%] w-8 animate-float-slow [animation-delay:-5s]" />

          <Sparkle color={c.white} className="absolute left-14 top-2 w-7 animate-twinkle" />
          <Sparkle color={c.sun} className="absolute right-14 top-[58%] w-6 animate-twinkle [animation-delay:-1.2s]" />
          <Sparkle color={c.white} className="absolute bottom-10 left-1/3 w-6 animate-twinkle [animation-delay:-0.6s]" />

          {/* price sticker */}
          <div className="absolute -right-1 bottom-4 grid size-24 rotate-12 place-items-center rounded-full border-[3px] border-ink bg-sun text-center shadow-pop animate-bob sm:right-2 sm:size-28">
            <p className="font-display leading-none">
              <span className="block text-xs font-bold uppercase tracking-wide">from</span>
              <span className="block text-4xl font-extrabold">₹150</span>
            </p>
          </div>

          {/* hand-written hint */}
          <div className="pointer-events-none absolute left-0 top-[58%] hidden w-32 -rotate-6 sm:block">
            <p className="font-hand text-2xl font-bold leading-6 text-ink">go on, try it!</p>
            <HandArrow className="ml-6 mt-1 w-16 animate-nudge" />
          </div>
        </div>
      </div>
    </section>
  );
}
