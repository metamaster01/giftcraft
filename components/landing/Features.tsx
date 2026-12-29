import { FEATURES } from "@/lib/site";
import { FeatureIcon } from "./art";
import { Reveal } from "./Reveal";

const bubble = {
  pink: "bg-pink-soft",
  sky: "bg-sky-soft",
  sun: "bg-sun-soft",
  grape: "bg-grape-soft",
  mint: "bg-mint-soft",
  tangerine: "bg-[#ffd9bd]",
} as const;

export function Features() {
  return (
    <section id="features" className="px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-hand text-3xl font-bold text-pink">why it feels different</p>
          <h2 className="mt-1 text-4xl font-extrabold sm:text-5xl">
            Not a slideshow. A <span className="marker">tiny experience.</span>
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <li key={f.title}>
              <Reveal delay={(i % 3) * 0.1} className="h-full">
                <div className="card-pop h-full p-6 transition duration-200 hover:-translate-y-1 hover:shadow-pop-lg">
                  <div className={`${bubble[f.tint]} grid size-24 place-items-center rounded-3xl border-[3px] border-ink`}>
                    <FeatureIcon name={f.icon} className="size-16" />
                  </div>
                  <h3 className="mt-5 text-2xl font-extrabold">{f.title}</h3>
                  <p className="mt-2 text-ink-soft">{f.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
