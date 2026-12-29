import { TICKER } from "@/lib/site";
import { Star, c } from "./art";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {TICKER.map((t) => (
        <li key={t} className="flex items-center">
          <span className="px-6 font-display text-2xl font-extrabold uppercase tracking-wide sm:text-3xl">{t}</span>
          <Star color={c.sun} className="size-7" />
        </li>
      ))}
    </ul>
  );
}

/** A tilted ticker strip that sits between the hero and the next section. */
export function Marquee() {
  return (
    <div className="relative z-10 -my-6 overflow-x-clip py-6">
      <div className="-mx-6 -rotate-1 border-y-[3px] border-ink bg-ink py-3 text-cream">
        <div className="flex w-max animate-marquee">
          <Row />
          <Row hidden />
        </div>
      </div>
    </div>
  );
}
