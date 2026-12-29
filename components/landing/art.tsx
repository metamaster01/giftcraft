import type { CSSProperties } from "react";

/**
 * The illustration set. One style everywhere: thick ink outline, flat bright
 * fills, a small white highlight on every shape. All colours are CSS variables
 * from globals.css, so re-theming the site re-colours the art too.
 */

const INK = "var(--color-ink)";
const line = { stroke: INK, strokeWidth: 4, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { ...line, strokeWidth: 3 } as const;

export const c = {
  pink: "var(--color-pink)",
  pinkSoft: "var(--color-pink-soft)",
  sun: "var(--color-sun)",
  sunSoft: "var(--color-sun-soft)",
  mint: "var(--color-mint)",
  mintSoft: "var(--color-mint-soft)",
  sky: "var(--color-sky)",
  skySoft: "var(--color-sky-soft)",
  grape: "var(--color-grape)",
  grapeSoft: "var(--color-grape-soft)",
  tangerine: "var(--color-tangerine)",
  cream: "var(--color-cream)",
  white: "#ffffff",
};

type Art = { color?: string; className?: string; style?: CSSProperties };

/* ------------------------------------------------------------------ */
/* Small floaters                                                      */
/* ------------------------------------------------------------------ */

export function Balloon({ color = c.pink, className, style }: Art) {
  return (
    <svg viewBox="0 0 80 150" className={className} style={style} aria-hidden="true">
      <path d="M40 89 C32 106 48 118 40 146" fill="none" {...thin} />
      <path
        d="M40 5 C67 5 77 30 71 52 C66 72 51 84 40 86 C29 84 14 72 9 52 C3 30 13 5 40 5Z"
        fill={color}
        {...line}
      />
      <path d="M33 90 L40 80 L47 90 Z" fill={color} {...thin} />
      <ellipse cx="25" cy="29" rx="5.5" ry="12" transform="rotate(25 25 29)" fill="#fff" opacity=".5" />
    </svg>
  );
}

export function Star({ color = c.sun, className, style }: Art) {
  return (
    <svg viewBox="0 0 60 60" className={className} style={style} aria-hidden="true">
      <path
        d="M30 5 L37.5 21.5 L55 23.5 L42 35.5 L45.5 53 L30 44.5 L14.5 53 L18 35.5 L5 23.5 L22.5 21.5 Z"
        fill={color}
        {...line}
      />
      <path d="M24 18 L27 14" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function Heart({ color = c.pink, className, style }: Art) {
  return (
    <svg viewBox="0 0 60 56" className={className} style={style} aria-hidden="true">
      <path
        d="M30 52 C8 36 3 25 3 17 C3 9 9 4 17 4 C23 4 27.5 7 30 12.5 C32.5 7 37 4 43 4 C51 4 57 9 57 17 C57 25 52 36 30 52Z"
        fill={color}
        {...line}
      />
      <path d="M13 17 C13 13 16 11 19 11" fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".7" />
    </svg>
  );
}

export function Sparkle({ color = c.white, className, style }: Art) {
  return (
    <svg viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <path
        d="M20 2 C21.5 13 27 18.5 38 20 C27 21.5 21.5 27 20 38 C18.5 27 13 21.5 2 20 C13 18.5 18.5 13 20 2Z"
        fill={color}
        {...thin}
      />
    </svg>
  );
}

export function Cloud({ color = c.white, className, style }: Art) {
  return (
    <svg viewBox="0 0 120 60" className={className} style={style} aria-hidden="true">
      <path
        d="M24 54 C10 54 4 44 8 35 C11 28 19 27 24 29 C25 17 37 10 48 15 C54 5 72 5 78 16 C90 11 104 19 102 32 C113 33 118 44 111 51 C108 54 104 54 100 54 Z"
        fill={color}
        {...line}
      />
    </svg>
  );
}

export function Squiggle({ color = c.pink, className }: Art) {
  return (
    <svg viewBox="0 0 220 18" className={className} preserveAspectRatio="none" aria-hidden="true">
      <path
        d="M3 10 Q 18 -1 33 10 T 63 10 T 93 10 T 123 10 T 153 10 T 183 10 T 217 10"
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Hand-drawn curved arrow, tail top-left, head bottom-right */
export function HandArrow({ className, style }: Art) {
  return (
    <svg viewBox="0 0 100 80" className={className} style={style} aria-hidden="true">
      <path d="M6 8 C 40 -2, 86 14, 80 62" fill="none" {...line} strokeWidth={4.5} />
      <path d="M62 50 L80 66 L92 44" fill="none" {...line} strokeWidth={4.5} />
    </svg>
  );
}

export function GiftBox({ body = c.pink, ribbon = c.sun, className, style }: { body?: string; ribbon?: string } & Art) {
  return (
    <svg viewBox="0 0 130 130" className={className} style={style} aria-hidden="true">
      <ellipse cx="65" cy="122" rx="50" ry="7" fill={INK} opacity=".15" />
      <rect x="16" y="60" width="98" height="60" rx="9" fill={body} {...line} />
      <rect x="55" y="60" width="20" height="60" fill={ribbon} {...line} />
      <path d="M26 72 V104" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".45" />
      <rect x="9" y="38" width="112" height="28" rx="9" fill={body} {...line} />
      <rect x="55" y="38" width="20" height="28" fill={ribbon} {...line} />
      <path d="M19 48 H38" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".45" />
      <path d="M65 38 C40 2 12 26 65 38Z" fill={ribbon} {...line} />
      <path d="M65 38 C90 2 118 26 65 38Z" fill={ribbon} {...line} />
      <circle cx="65" cy="38" r="8" fill={ribbon} {...line} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* The cake (used in the hero phone and the Birthday card)             */
/* ------------------------------------------------------------------ */

function Tier({
  x, top, w, h, r, color, icing = "#fff",
}: { x: number; top: number; w: number; h: number; r: number; color: string; icing?: string }) {
  const y1 = top + r;
  const y2 = top + r + 6;
  const n = Math.max(3, Math.round(w / 26));
  const seg = w / n;
  let d = `M${x} ${y1} A${r} ${r} 0 0 1 ${x + r} ${top} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y1} V${y2}`;
  for (let i = 0; i < n; i++) d += ` q${-seg / 2} ${i % 2 === 0 ? 24 : 15} ${-seg} 0`;
  d += " Z";
  return (
    <g>
      <rect x={x} y={top} width={w} height={h} rx={r} fill={color} {...line} />
      <path d={d} fill={icing} {...line} />
    </g>
  );
}

export function Cake({ lit = false, className, style }: { lit?: boolean } & Art) {
  const candles = [
    { x: 86, color: c.pink },
    { x: 110, color: c.sky },
    { x: 134, color: c.mint },
  ];
  return (
    <svg viewBox="0 0 220 230" className={className} style={style} aria-hidden="true" overflow="visible">
      <defs>
        <radialGradient id="cake-glow">
          <stop offset="0%" stopColor="#ffe08a" stopOpacity=".95" />
          <stop offset="100%" stopColor="#ffb703" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="110" cy="218" rx="96" ry="9" fill={INK} opacity=".16" />
      <Tier x={20} top={146} w={180} h={68} r={18} color={c.pink} />
      <Tier x={50} top={96} w={120} h={58} r={16} color={c.sun} icing={c.white} />
      {/* sprinkles */}
      {[
        [38, 186, 20, c.sun], [66, 196, 80, c.white], [94, 184, -30, c.mint], [126, 197, 40, c.sky],
        [152, 185, -60, c.sun], [178, 196, 10, c.white], [74, 132, 30, c.pink], [104, 138, -40, c.mint],
        [136, 130, 70, c.sky], [155, 138, -20, c.pink],
      ].map(([x, y, rot, col], i) => (
        <rect key={i} x={Number(x) - 6} y={Number(y) - 2.5} width="12" height="5" rx="2.5" fill={String(col)}
          transform={`rotate(${rot} ${x} ${y})`} stroke={INK} strokeWidth="1.6" />
      ))}
      {/* candles */}
      {candles.map(({ x, color }, i) => (
        <g key={i}>
          <rect x={x - 6} y={56} width="12" height="42" rx="4" fill={color} {...thin} />
          <path d={`M${x - 6} 70 L${x + 6} 66 M${x - 6} 82 L${x + 6} 78`} stroke="#fff" strokeWidth="3" opacity=".55" />
          <path d={`M${x} 56 v-5`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
          {lit && (
            <g transform={`translate(${x} 51)`}>
              <circle r="30" cy="-14" fill="url(#cake-glow)" />
              <g className="animate-flicker origin-bottom [transform-box:fill-box]">
                <path d="M0 0 C-10 -11 -5 -24 0 -38 C5 -24 10 -11 0 0Z" fill="#ffb703" {...thin} strokeWidth={2.5} />
                <path d="M0 -2 C-4 -8 -2 -15 0 -22 C2 -15 4 -8 0 -2Z" fill="#fff3b0" />
              </g>
            </g>
          )}
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* How it works: three step illustrations                              */
/* ------------------------------------------------------------------ */

export function StepPick({ className }: Art) {
  return (
    <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
      {/* left card: birthday */}
      <g transform="rotate(-12 80 120)">
        <rect x="32" y="48" width="84" height="116" rx="14" fill={c.pink} {...line} />
        <rect x="42" y="108" width="38" height="28" rx="6" fill={c.sunSoft} {...thin} />
        <path d="M42 118 q4.75 8 9.5 0 q4.75 8 9.5 0 q4.75 8 9.5 0 q4.75 8 9.5 0" fill="none" {...thin} strokeWidth={2.5} />
        <path d="M61 108 v-12" {...thin} />
        <path d="M61 96 c-5 -5 -2 -10 0 -14 c2 4 5 9 0 14z" fill={c.sun} {...thin} strokeWidth={2.5} />
      </g>
      {/* right card: puzzle */}
      <g transform="rotate(12 180 120)">
        <rect x="144" y="48" width="84" height="116" rx="14" fill={c.mint} {...line} />
        <path d="M184 82 h22 v8 a7 7 0 1 1 0 14 v8 h-22 z" fill={c.white} {...thin} />
        <path d="M184 122 h22 v6 h-22z" fill={c.sunSoft} {...thin} strokeWidth={2.5} />
      </g>
      {/* centre card: proposal, in front and chosen */}
      <rect x="88" y="26" width="86" height="124" rx="14" fill={c.sun} {...line} />
      <path
        d="M131 112 C112 98 107 89 107 82 C107 76 112 72 118 72 C123 72 128 75 131 80 C134 75 139 72 144 72 C150 72 155 76 155 82 C155 89 150 98 131 112Z"
        fill={c.pink} {...line}
      />
      <path d="M104 46 h54 M110 56 h42" stroke={INK} strokeWidth="4" strokeLinecap="round" opacity=".35" />
      <circle cx="170" cy="34" r="16" fill={c.mint} {...line} />
      <path d="M162 34 l6 6 l10 -12" fill="none" stroke={INK} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* tapping hand/cursor */}
      <path d="M150 128 L150 166 L160 157 L168 175 L177 171 L169 153 L183 153 Z" fill={c.white} {...line} />
      <path d="M196 120 l7 -7 M203 134 h10 M192 108 v-9" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

export function StepCreate({ className }: Art) {
  return (
    <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
      {/* letter */}
      <g transform="rotate(7 175 100)">
        <rect x="118" y="26" width="116" height="132" rx="8" fill={c.white} {...line} />
        <path d="M134 62 h82 M134 82 h82 M134 102 h82 M134 122 h54" stroke={c.skySoft} strokeWidth="4" strokeLinecap="round" />
        <text x="134" y="54" fontSize="22" fontWeight="700" style={{ fontFamily: "var(--font-hand)" }} fill={INK}>Dear you,</text>
        <path d="M204 138 c-8 -12 -20 -14 -20 -5 c0 7 10 10 20 18 c10 -8 20 -11 20 -18 c0 -9 -12 -7 -20 5z" fill={c.pink} {...thin} strokeWidth={2.5} transform="translate(-6 -6) scale(.8)" />
      </g>
      {/* polaroid */}
      <g transform="rotate(-8 80 100)">
        <rect x="26" y="40" width="102" height="122" rx="6" fill={c.white} {...line} />
        <rect x="38" y="52" width="78" height="72" rx="3" fill={c.sky} {...thin} />
        <circle cx="96" cy="72" r="9" fill={c.sun} {...thin} strokeWidth={2.5} />
        <path d="M38 124 L62 90 L80 110 L92 98 L116 124 Z" fill={c.mint} {...thin} strokeWidth={2.5} />
        <rect x="52" y="30" width="46" height="16" rx="2" fill={c.pinkSoft} stroke={INK} strokeWidth="2.5" opacity=".95" />
        <path d="M44 142 q8 -8 16 0 t16 0 t16 0" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
      </g>
      {/* pencil */}
      <g transform="rotate(-38 200 150)">
        <rect x="150" y="142" width="84" height="18" rx="3" fill={c.sun} {...thin} />
        <path d="M234 142 L256 151 L234 160 Z" fill={c.sunSoft} {...thin} />
        <path d="M249 148 L256 151 L249 154 Z" fill={INK} />
        <rect x="136" y="142" width="14" height="18" rx="3" fill={c.pink} {...thin} />
        <path d="M150 142 v18" stroke={INK} strokeWidth="3" />
        <path d="M160 148 H225" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
      </g>
    </svg>
  );
}

export function StepShare({ className }: Art) {
  return (
    <svg viewBox="0 0 260 190" className={className} aria-hidden="true">
      {/* dashed flight trail */}
      <path d="M62 150 C 40 100, 100 70, 150 62 S 210 40, 214 30" fill="none" stroke={INK} strokeWidth="3.5" strokeDasharray="2 9" strokeLinecap="round" />
      {/* phone */}
      <rect x="82" y="14" width="102" height="166" rx="18" fill={c.white} {...line} />
      <rect x="92" y="34" width="82" height="136" rx="8" fill={c.skySoft} />
      <rect x="116" y="21" width="34" height="7" rx="3.5" fill={INK} />
      {/* incoming bubble */}
      <path d="M98 52 h42 a8 8 0 0 1 8 8 v14 a8 8 0 0 1 -8 8 h-34 l-8 8 v-8 a8 8 0 0 1 -0 -8 v-14 a8 8 0 0 1 0 -8z" fill={c.white} {...thin} />
      <path d="M106 62 h30 M106 72 h20" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity=".4" />
      {/* outgoing bubble with gift link */}
      <path d="M112 100 h54 a8 8 0 0 1 8 8 v36 a8 8 0 0 1 -8 8 h-4 v8 l-8 -8 h-42 a8 8 0 0 1 -8 -8 v-36 a8 8 0 0 1 8 -8z" fill={c.mintSoft} {...thin} />
      <rect x="118" y="108" width="40" height="26" rx="5" fill={c.pink} {...thin} strokeWidth={2.5} />
      <path d="M138 108 v26 M118 120 h40" stroke={c.sun} strokeWidth="4.5" />
      <path d="M118 144 h46" stroke={INK} strokeWidth="3.5" strokeLinecap="round" opacity=".5" />
      {/* paper plane */}
      <g transform="translate(196 6) rotate(8)">
        <path d="M0 22 L50 0 L36 44 L24 30 Z" fill={c.white} {...line} />
        <path d="M24 30 L50 0" fill="none" {...thin} strokeWidth={2.5} />
        <path d="M24 30 L26 42 L32 34" fill={c.sunSoft} {...thin} strokeWidth={2.5} />
      </g>
      <g transform="translate(32 112) rotate(-14) scale(.5)">
        <path d="M30 52 C8 36 3 25 3 17 C3 9 9 4 17 4 C23 4 27.5 7 30 12.5 C32.5 7 37 4 43 4 C51 4 57 9 57 17 C57 25 52 36 30 52Z" fill={c.pink} {...line} strokeWidth={6} />
      </g>
      <g transform="translate(206 120) rotate(12) scale(.38)">
        <path d="M30 52 C8 36 3 25 3 17 C3 9 9 4 17 4 C23 4 27.5 7 30 12.5 C32.5 7 37 4 43 4 C51 4 57 9 57 17 C57 25 52 36 30 52Z" fill={c.sun} {...line} strokeWidth={7} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Occasion illustrations                                              */
/* ------------------------------------------------------------------ */

export function RingBox({ className }: Art) {
  return (
    <svg viewBox="0 0 220 200" className={className} aria-hidden="true" overflow="visible">
      <ellipse cx="110" cy="184" rx="78" ry="9" fill={INK} opacity=".16" />
      {/* open lid, standing up behind the box */}
      <rect x="32" y="14" width="156" height="92" rx="20" fill={c.pink} {...line} />
      <rect x="45" y="26" width="130" height="68" rx="12" fill={c.pinkSoft} {...thin} />
      <path d="M52 34 H86" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".8" />
      {/* the ring, standing in the cushion */}
      <circle cx="110" cy="96" r="27" fill="none" stroke={INK} strokeWidth="17" />
      <circle cx="110" cy="96" r="27" fill="none" stroke={c.sun} strokeWidth="9" />
      <path d="M92 70 L100 54 H120 L128 70 L110 88 Z" fill={c.skySoft} {...line} />
      <path d="M92 70 H128 M100 54 L110 70 L120 54 M110 70 V88" fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M103 60 L108 56" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
      {/* box base with a velvet cushion lip */}
      <path d="M22 106 H198 V160 a20 20 0 0 1 -20 20 H42 a20 20 0 0 1 -20 -20 Z" fill={c.pink} {...line} />
      <rect x="22" y="98" width="176" height="24" rx="12" fill={c.grape} {...line} />
      <path d="M56 110 H164" stroke={INK} strokeWidth="4" strokeLinecap="round" opacity=".35" />
      <path d="M44 138 V162" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".45" />
      <path d="M110 164 C94 154 90 148 90 143 C90 139 93 137 97 137 C100 137 108 139 110 145 C112 139 120 137 123 137 C127 137 130 139 130 143 C130 148 126 154 110 164Z" fill={c.sun} {...thin} />
      <g transform="translate(160 30) scale(.9)">
        <path d="M20 2 C21.5 13 27 18.5 38 20 C27 21.5 21.5 27 20 38 C18.5 27 13 21.5 2 20 C13 18.5 18.5 13 20 2Z" fill={c.white} {...thin} />
      </g>
      <g transform="translate(42 30) scale(.6)">
        <path d="M20 2 C21.5 13 27 18.5 38 20 C27 21.5 21.5 27 20 38 C18.5 27 13 21.5 2 20 C13 18.5 18.5 13 20 2Z" fill={c.sun} {...thin} strokeWidth={4.5} />
      </g>
    </svg>
  );
}

export function PuzzleArt({ className }: Art) {
  return (
    <svg viewBox="0 0 230 190" className={className} aria-hidden="true" overflow="visible">
      <ellipse cx="115" cy="176" rx="84" ry="8" fill={INK} opacity=".16" />
      {/* left piece, knob on right */}
      <g transform="rotate(-6 70 100)">
        <path d="M22 52 H92 V84 A15 15 0 1 1 92 114 V146 H22 Z" fill={c.sky} {...line} />
        <circle cx="50" cy="82" r="11" fill={c.sun} {...thin} />
        <path d="M30 128 L52 104 L68 120 L80 110 L92 124 V146 H30Z" fill={c.mint} stroke="none" />
        <path d="M30 60 H44" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".5" />
      </g>
      {/* right piece, socket on left */}
      <g transform="translate(18 -10) rotate(8 160 100)">
        <path d="M112 52 H182 V146 H112 V114 A15 15 0 1 0 112 84 Z" fill={c.sun} {...line} />
        <path d="M112 146 L126 120 L142 136 L158 112 L182 146Z" fill={c.pink} stroke="none" />
        <circle cx="160" cy="76" r="9" fill={c.white} {...thin} />
        <path d="M122 60 H136" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".6" />
      </g>
      {/* floating loose piece */}
      <g transform="translate(150 118) rotate(18)">
        <path d="M0 0 H34 V12 A8 8 0 1 1 34 28 V40 H0 Z" fill={c.grape} {...thin} />
      </g>
      <g transform="translate(16 18) scale(.7)">
        <path d="M20 2 C21.5 13 27 18.5 38 20 C27 21.5 21.5 27 20 38 C18.5 27 13 21.5 2 20 C13 18.5 18.5 13 20 2Z" fill={c.white} {...thin} strokeWidth={4.5} />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Feature icons (64x64)                                               */
/* ------------------------------------------------------------------ */

const icon = (children: React.ReactNode, className?: string) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">{children}</svg>
);

export function FeatureIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "touch":
      return icon(
        <>
          <rect x="6" y="14" width="34" height="18" rx="9" fill={c.mint} {...thin} />
          <text x="23" y="27.5" textAnchor="middle" fontSize="11" fontWeight="800" fill={INK} style={{ fontFamily: "var(--font-display)" }}>Yes</text>
          <rect x="36" y="38" width="22" height="13" rx="6.5" fill={c.white} {...thin} strokeWidth={2.5} />
          <text x="47" y="48" textAnchor="middle" fontSize="8" fontWeight="800" fill={INK} style={{ fontFamily: "var(--font-display)" }}>no</text>
          <path d="M18 34 L18 52 L23 47 L27 56 L31 54 L27 45 L34 45 Z" fill={c.white} {...thin} strokeWidth={2.5} />
        </>, className);
    case "sound":
      return icon(
        <>
          <circle cx="30" cy="34" r="22" fill={INK} />
          <circle cx="30" cy="34" r="15" fill="none" stroke="#fff" strokeWidth="1.5" opacity=".35" />
          <circle cx="30" cy="34" r="8" fill={c.pink} {...thin} strokeWidth={2.5} />
          <circle cx="30" cy="34" r="2" fill={INK} />
          <path d="M44 20 V8 L58 12 V24" fill="none" {...thin} />
          <circle cx="41" cy="21" r="5" fill={c.sun} {...thin} strokeWidth={2.5} />
          <circle cx="55" cy="25" r="5" fill={c.sun} {...thin} strokeWidth={2.5} />
        </>, className);
    case "look":
      return icon(
        <>
          <path d="M32 6 C14 6 4 18 4 31 C4 45 15 58 30 58 C37 58 38 52 34 48 C30 43 33 38 39 38 H50 C56 38 60 34 60 28 C60 15 48 6 32 6Z" fill={c.white} {...line} />
          <circle cx="20" cy="26" r="5" fill={c.pink} {...thin} strokeWidth={2.5} />
          <circle cx="32" cy="18" r="5" fill={c.sun} {...thin} strokeWidth={2.5} />
          <circle cx="45" cy="24" r="5" fill={c.mint} {...thin} strokeWidth={2.5} />
          <circle cx="20" cy="42" r="5" fill={c.sky} {...thin} strokeWidth={2.5} />
        </>, className);
    case "cinema":
      return icon(
        <>
          <path d="M26 6 H38 L56 56 H8 Z" fill={c.sunSoft} {...thin} />
          <path d="M26 6 H38 L48 34 H16 Z" fill={c.sun} stroke="none" opacity=".8" />
          <rect x="20" y="2" width="24" height="9" rx="3" fill={INK} />
          <path d="M20 56 q12 -10 24 0" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </>, className);
    case "voice":
      return icon(
        <>
          <rect x="22" y="4" width="20" height="32" rx="10" fill={c.pink} {...line} />
          <path d="M28 12 V18" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" opacity=".6" />
          <path d="M14 28 C14 42 50 42 50 28" fill="none" {...line} />
          <path d="M32 40 V54 M22 56 H42" fill="none" {...line} />
          <path d="M8 20 v10 M56 20 v10" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
        </>, className);
    case "link":
      return icon(
        <>
          <rect x="3" y="22" width="30" height="20" rx="10" fill={c.white} {...line} transform="rotate(-35 18 32)" />
          <rect x="31" y="22" width="30" height="20" rx="10" fill={c.sunSoft} {...line} transform="rotate(-35 46 32)" />
          <path d="M24 38 L40 26" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        </>, className);
    default:
      return null;
  }
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill={c.mint} stroke={INK} strokeWidth="2" />
      <path d="M7 12.5 l3.4 3.4 L17 8.8" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x="5" y="19" width="30" height="17" rx="4" fill={c.pink} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="3" y="13" width="34" height="9" rx="4" fill={c.pink} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="17" y="13" width="6" height="23" fill={c.sun} stroke={INK} strokeWidth="3" />
      <path d="M20 13 C13 2 4 7 20 13Z M20 13 C27 2 36 7 20 13Z" fill={c.sun} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}
