"use client";

import { AnimatePresence, motion } from "framer-motion";
import { flavourOf, type FlavourId } from "@/lib/birthday/gift";

const INK = "var(--color-ink)";
const CANDLE_COLORS = ["var(--p-main)", "var(--p-pop)", "var(--p-alt)", "#06d6a0", "#ffffff"];

type Spot = { x: number; top: number; digit?: string; color: string };

/**
 * Up to 8 years old: one stick candle per year.
 * Older: big number candles, because 27 sticks would not fit (or be safe).
 */
function candleSpots(age: number): Spot[] {
  if (age <= 8) {
    return Array.from({ length: age }, (_, i) => ({
      x: age === 1 ? 160 : 108 + ((i + 0.5) * 104) / age,
      top: 88,
      color: CANDLE_COLORS[i % CANDLE_COLORS.length],
    }));
  }
  const digits = String(age).split("");
  const w = 46;
  const gap = 8;
  const total = digits.length * w + (digits.length - 1) * gap;
  return digits.map((d, i) => ({
    x: 160 - total / 2 + w / 2 + i * (w + gap),
    top: 54,
    digit: d,
    color: CANDLE_COLORS[i % CANDLE_COLORS.length],
  }));
}

const BASE_Y = 132; // where candles sit (top of the upper tier)

function Flame({ x, y, delay }: { x: number; y: number; delay: number }) {
  // the outer <g> places the flame; the inner motion.g only scales it
  // (framer-motion would otherwise overwrite the position)
  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0, opacity: 0, transition: { duration: 0.22, delay: delay * 0.5 } }}
        transition={{ type: "spring", stiffness: 420, damping: 14, delay }}
        style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}
      >
        <circle r="30" cy="-16" fill="url(#glow)" />
        <g className="animate-flicker origin-bottom [transform-box:fill-box]">
          <path d="M0 0 C-10 -11 -5 -24 0 -38 C5 -24 10 -11 0 0Z" fill="#ffb703" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M0 -2 C-4 -8 -2 -15 0 -22 C2 -15 4 -8 0 -2Z" fill="#fff3b0" />
        </g>
      </motion.g>
    </g>
  );
}

export function BirthdayCake({
  age,
  flavour,
  lit,
  className,
}: {
  age: number;
  flavour: FlavourId;
  lit: boolean;
  className?: string;
}) {
  const f = flavourOf(flavour);
  const spots = candleSpots(age);
  const wasLit = lit; // flames render only while lit

  return (
    <svg viewBox="0 0 320 300" className={className} overflow="visible" aria-hidden="true">
      <defs>
        <radialGradient id="glow">
          <stop offset="0%" stopColor="#ffe08a" stopOpacity=".95" />
          <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* plate */}
      <ellipse cx="160" cy="284" rx="140" ry="12" fill={INK} opacity=".16" />
      <ellipse cx="160" cy="276" rx="132" ry="14" fill="#fff" stroke={INK} strokeWidth="4" />

      {/* bottom tier */}
      <rect x="34" y="196" width="252" height="76" rx="20" fill={f.sponge} stroke={INK} strokeWidth="4" />
      <path d="M34 214 Q54 244 76 214 Q96 244 118 214 Q138 244 160 214 Q180 244 202 214 Q222 244 244 214 Q262 244 286 214 V210 Q286 196 270 196 H50 Q34 196 34 210Z" fill={f.icing} stroke={INK} strokeWidth="4" strokeLinejoin="round" />

      {/* top tier */}
      <rect x="72" y={BASE_Y} width="176" height="70" rx="18" fill={f.sponge} stroke={INK} strokeWidth="4" />
      <path d="M72 148 Q90 174 110 148 Q130 174 150 148 Q170 174 190 148 Q210 174 230 148 Q244 166 248 148 V146 Q248 132 232 132 H88 Q72 132 72 146Z" fill={f.icing} stroke={INK} strokeWidth="4" strokeLinejoin="round" />

      {/* sprinkles */}
      {[
        [58, 248, 20, "#ffc93c"], [100, 254, 80, "#fff"], [140, 246, -30, "#06d6a0"], [186, 255, 40, "#4cc9f0"],
        [230, 246, -60, "#ffc93c"], [264, 254, 10, "#fff"], [96, 176, 30, "#ff4d8d"], [138, 180, -40, "#06d6a0"],
        [184, 176, 70, "#4cc9f0"], [222, 182, -20, "#ff4d8d"],
      ].map(([x, y, rot, col], i) => (
        <rect key={i} x={Number(x) - 6} y={Number(y) - 2.5} width="12" height="5" rx="2.5" fill={String(col)} transform={`rotate(${rot} ${x} ${y})`} stroke={INK} strokeWidth="1.6" />
      ))}

      {/* candles */}
      {spots.map((s, i) => (
        <g key={i}>
          {s.digit ? (
            <>
              <rect x={s.x - 23} y={BASE_Y - 70} width="46" height="74" rx="14" fill={s.color} stroke={INK} strokeWidth="4" />
              <text x={s.x} y={BASE_Y - 15} textAnchor="middle" fontSize="54" fontWeight="900" fill="#fff" stroke={INK} strokeWidth="4" paintOrder="stroke" style={{ fontFamily: "var(--font-display)" }}>
                {s.digit}
              </text>
              <path d={`M${s.x} ${BASE_Y - 70} v-8`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </>
          ) : (
            <>
              <rect x={s.x - 6} y={s.top} width="12" height={BASE_Y - s.top + 4} rx="4" fill={s.color} stroke={INK} strokeWidth="3" />
              <path d={`M${s.x - 6} ${s.top + 14} L${s.x + 6} ${s.top + 10} M${s.x - 6} ${s.top + 28} L${s.x + 6} ${s.top + 24}`} stroke="#fff" strokeWidth="3" opacity=".55" />
              <path d={`M${s.x} ${s.top} v-5`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </>
          )}
        </g>
      ))}

      {/* flames */}
      <AnimatePresence>
        {wasLit
          ? spots.map((s, i) => (
              <Flame key={i} x={s.x} y={s.digit ? BASE_Y - 78 : s.top - 5} delay={i * 0.12} />
            ))
          : null}
      </AnimatePresence>
    </svg>
  );
}

/** Where the candle flames are, as percent of the cake box. Used for smoke puffs. */
export function flamePercents(age: number) {
  return candleSpots(age).map((s) => ({
    x: (s.x / 320) * 100,
    y: (((s.digit ? BASE_Y - 78 : s.top - 5) - 20) / 300) * 100,
  }));
}
