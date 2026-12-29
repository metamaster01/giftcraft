"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cake, c } from "./art";

type Phase = "unlit" | "lit" | "out";
type Bit = { id: number; x: number; y: number; r: number; color: string; round: boolean };

const COLORS = [c.pink, c.sun, c.mint, c.sky, c.grape, c.white];

const TITLE: Record<Phase, string> = {
  unlit: "Light the candle",
  lit: "Make a wish…",
  out: "Wish sent! 🎉",
};

/**
 * A tiny taste of the real product: tap the cake to light the candle, tap again
 * to blow it out and burst confetti.
 */
export function HeroPhone() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("unlit");
  const [bits, setBits] = useState<Bit[]>([]);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tap = () => {
    if (phase === "unlit") {
      setPhase("lit");
      return;
    }
    if (phase === "lit") {
      setPhase("out");
      if (!reduced) {
        setBits(
          Array.from({ length: 28 }, (_, i) => {
            const a = Math.random() * Math.PI * 2;
            const d = 80 + Math.random() * 120;
            return {
              id: i,
              x: Math.cos(a) * d,
              y: Math.sin(a) * d - 70,
              r: (Math.random() - 0.5) * 720,
              color: COLORS[i % COLORS.length],
              round: i % 3 === 0,
            };
          }),
        );
      }
      timer.current = window.setTimeout(() => {
        setPhase("unlit");
        setBits([]);
      }, 3400);
    }
  };

  return (
    <div className="w-[272px] rotate-[-3deg] rounded-[2.7rem] border-4 border-ink bg-ink p-[9px] shadow-pop-lg">
      <div className="relative h-[540px] overflow-hidden rounded-[2.2rem] bg-gradient-to-b from-pink via-[#ff7aa8] to-sun">
        {/* background blobs */}
        <div className="absolute -left-10 top-24 size-40 rounded-full bg-white/25" />
        <div className="absolute -right-12 bottom-24 size-48 rounded-full bg-sun-soft/50" />
        {/* notch */}
        <div className="absolute left-1/2 top-2.5 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />

        <div className="relative flex h-full flex-col items-center px-5 pb-6 pt-14 text-center">
          <span className="rounded-full border-[3px] border-ink bg-white px-3 py-0.5 text-sm font-extrabold shadow-pop-sm rotate-2">
            for <span className="font-display text-base text-pink">Ananya</span>
          </span>

          <h2 aria-live="polite" className="mt-5 min-h-[2.6em] font-display text-[1.9rem] font-extrabold leading-[1.05] text-ink">
            {TITLE[phase]}
          </h2>

          <button
            type="button"
            onClick={tap}
            aria-label={phase === "unlit" ? "Light the candle" : phase === "lit" ? "Blow out the candle" : "Wish sent"}
            className="relative mt-auto w-[220px] cursor-pointer transition-transform active:scale-95"
          >
            <Cake lit={phase === "lit"} className="w-full" />
            <span className="pointer-events-none absolute left-1/2 top-[38%]">
              {bits.map((b) => (
                <motion.span
                  key={b.id}
                  className={`absolute block border-2 border-ink ${b.round ? "size-3 rounded-full" : "h-3.5 w-2.5 rounded-[3px]"}`}
                  style={{ background: b.color }}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0.5 }}
                  animate={{ x: b.x, y: [0, b.y, b.y + 150], rotate: b.r, opacity: [1, 1, 0], scale: 1 }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                />
              ))}
            </span>
          </button>

          <p className="mt-3 animate-pulse font-display text-base font-bold text-ink/80">
            {phase === "unlit" ? "tap the cake" : phase === "lit" ? "tap again to blow it out" : "\u00a0"}
          </p>
        </div>
      </div>
    </div>
  );
}
