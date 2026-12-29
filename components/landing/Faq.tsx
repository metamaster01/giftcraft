import { FAQ } from "@/lib/site";
import { Reveal } from "./Reveal";

export function Faq() {
  return (
    <section id="faq" className="px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <Reveal className="text-center">
          <p className="font-hand text-3xl font-bold text-pink">got questions?</p>
          <h2 className="mt-1 text-4xl font-extrabold sm:text-5xl">Quick answers</h2>
        </Reveal>

        <div className="mt-12 space-y-4">
          {FAQ.map((item, i) => (
            <Reveal key={item.q} delay={Math.min(i, 3) * 0.06}>
              <details className="card-pop group rounded-3xl open:bg-sun-soft">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-xl font-bold marker:hidden [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    className="grid size-9 shrink-0 place-items-center rounded-full border-[3px] border-ink bg-white transition-transform duration-200 group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 24 24" className="size-4">
                      <path d="M12 4 V20 M4 12 H20" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
                    </svg>
                  </span>
                </summary>
                <p className="px-5 pb-5 text-ink-soft">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
