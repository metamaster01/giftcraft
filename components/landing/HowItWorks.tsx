import { STEPS } from "@/lib/site";
import { StepCreate, StepPick, StepShare } from "./art";
import { Reveal } from "./Reveal";

const panel = { pink: "bg-pink-soft", sun: "bg-sun-soft", mint: "bg-mint-soft" } as const;
const badge = { pink: "bg-pink text-white", sun: "bg-sun text-ink", mint: "bg-mint text-ink" } as const;
const art = [StepPick, StepCreate, StepShare];

export function HowItWorks() {
  return (
    <section id="how" className="relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-hand text-3xl font-bold text-pink">three tiny steps</p>
          <h2 className="mt-1 text-4xl font-extrabold sm:text-5xl">
            From idea to <span className="marker">&ldquo;wow&rdquo;</span> in minutes
          </h2>
        </Reveal>

        <ol className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((s, i) => {
            const Art = art[i];
            return (
              <li key={s.n}>
                <Reveal delay={i * 0.12} className="h-full">
                  <div className="card-pop flex h-full flex-col overflow-hidden">
                    <div className={`${panel[s.tint]} relative border-b-[3px] border-ink px-6 pb-4 pt-8`}>
                      <span
                        className={`${badge[s.tint]} absolute left-4 top-4 grid size-11 place-items-center rounded-full border-[3px] border-ink font-display text-2xl font-extrabold shadow-pop-sm`}
                      >
                        {s.n}
                      </span>
                      <Art className="mx-auto w-full max-w-[17rem]" />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-3xl font-extrabold">{s.title}</h3>
                      <p className="mt-2 text-ink-soft">{s.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
