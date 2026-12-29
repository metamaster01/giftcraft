import { Balloon, GiftBox, Heart, Sparkle, Star, c } from "./art";
import { Reveal } from "./Reveal";

export function FinalCta() {
  return (
    <section className="px-5 pb-24">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border-[3px] border-ink bg-grape px-6 py-14 text-white shadow-pop-lg sm:px-12 sm:py-16">
          <div className="dots absolute inset-0 opacity-20 [--color-ink:white]" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.2fr_1fr]">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl">
                Someone you love is waiting to be surprised.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-lg text-white/90 md:mx-0">
                It takes a few minutes to make and they&apos;ll remember it for years.
              </p>
              <a href="#occasions" className="btn btn-sun mt-8 text-xl">
                Create a gift <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="relative mx-auto h-56 w-full max-w-xs sm:h-64">
              <GiftBox body={c.pink} ribbon={c.sun} className="absolute bottom-0 left-1/2 w-44 -translate-x-1/2 animate-bob sm:w-52" />
              <Balloon color={c.sky} className="absolute left-2 top-0 w-12 animate-float" />
              <Balloon color={c.mint} className="absolute right-3 top-2 w-14 animate-float-slow [animation-delay:-2s]" />
              <Star color={c.sun} className="absolute right-12 top-[52%] w-10 animate-wiggle" />
              <Heart color={c.pinkSoft} className="absolute left-6 top-[55%] w-9 animate-float [animation-delay:-1s]" />
              <Sparkle color={c.white} className="absolute left-1/3 top-2 w-7 animate-twinkle" />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
