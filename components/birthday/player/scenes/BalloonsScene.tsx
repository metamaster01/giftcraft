// "use client";

// import { useMemo, useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { LOTTIE, SCENE_POSE } from "@/lib/birthday/assets";
// import { burst } from "@/lib/birthday/fx";
// import { play } from "@/lib/birthday/sfx";
// import { LottieBurst } from "../../LottieBurst";
// import { Mascot } from "../../Mascot";
// import { HEAD, Hint, NextButton, type SceneProps } from "../ui";

// const SPOTS: Record<number, { x: number; y: number }[]> = {
//   1: [{ x: 50, y: 45 }],
//   2: [{ x: 30, y: 34 }, { x: 70, y: 52 }],
//   3: [{ x: 26, y: 28 }, { x: 74, y: 36 }, { x: 48, y: 64 }],
//   4: [{ x: 27, y: 27 }, { x: 74, y: 31 }, { x: 31, y: 63 }, { x: 70, y: 67 }],
//   5: [{ x: 24, y: 24 }, { x: 76, y: 27 }, { x: 50, y: 46 }, { x: 27, y: 68 }, { x: 73, y: 70 }],
// };

// /** Moment 4: pop the balloons, each one reveals a reason. */
// export function BalloonsScene({ gift, palette, next }: SceneProps) {
//   const reasons = gift.reasons;
//   const spots = SPOTS[Math.min(5, Math.max(1, reasons.length))];
//   const colors = useMemo(() => [palette.main, palette.alt, palette.pop, "#06d6a0", "#ff8a3d"], [palette]);

//   const [popped, setPopped] = useState<number[]>([]);
//   const [shown, setShown] = useState<number | null>(null);
//   const [bursts, setBursts] = useState<{ id: number; x: number; y: number }[]>([]);
//   const area = useRef<HTMLDivElement>(null);
//   const done = popped.length === reasons.length;

//   const pop = (i: number, el: HTMLElement) => {
//     if (popped.includes(i)) return;
//     setPopped((p) => [...p, i]);
//     setShown(i);
//     play("balloonPop", { volume: 0.9, rate: 0.95 + Math.random() * 0.2 });
//     const r = el.getBoundingClientRect();
//     burst([colors[i % colors.length], "#ffffff", palette.alt], (r.left + r.width / 2) / window.innerWidth, (r.top + r.height / 2) / window.innerHeight, 0.55);
//     const a = area.current?.getBoundingClientRect();
//     if (a) setBursts((b) => [...b, { id: i, x: r.left + r.width / 2 - a.left, y: r.top + r.height / 2 - a.top }]);
//   };

//   return (
//     <div className="dots absolute inset-0 flex flex-col px-5 pt-20 pb-6 text-center">
//       <h2 className={`${HEAD} text-4xl font-extrabold`}>
//         Pop a balloon, <span className="marker">{gift.star.name}</span>
//       </h2>
//       <p className="mt-1 text-sm font-bold text-ink-soft">
//         {popped.length} of {reasons.length} popped
//       </p>

//       <div ref={area} className="relative mt-2 min-h-0 flex-1">
//         {reasons.map((_, i) => {
//           const s = spots[i];
//           const isPopped = popped.includes(i);
//           return (
//             <div
//               key={i}
//               className="absolute"
//               style={{ left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%, -50%)" }}
//             >
//               <AnimatePresence>
//                 {!isPopped ? (
//                   <div className={i % 2 ? "animate-float-slow" : "animate-float"} style={{ animationDelay: `${i * -1.3}s` }}>
//                     <motion.button
//                       type="button"
//                       aria-label={`Pop balloon ${i + 1}`}
//                       initial={{ y: 400, scale: 0.7 }}
//                       animate={{ y: 0, scale: 1 }}
//                       exit={{ scale: 1.7, opacity: 0, transition: { duration: 0.12 } }}
//                       transition={{ type: "spring", stiffness: 110, damping: 14, delay: 0.2 + i * 0.15 }}
//                       whileTap={{ scale: 0.92 }}
//                       onClick={(e) => pop(i, e.currentTarget)}
//                       className="block w-[5.5rem] cursor-pointer"
//                     >
//                       <svg viewBox="0 0 90 140" aria-hidden="true" className="w-full">
//                         <path d="M45 118 C41 126 49 128 45 138" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
//                         <path d="M45 6 C80 6 88 40 80 66 C72 92 56 106 45 112 C34 106 18 92 10 66 C2 40 10 6 45 6Z" fill={colors[i % colors.length]} stroke="var(--color-ink)" strokeWidth="4" strokeLinejoin="round" />
//                         <path d="M38 112 L45 122 L52 112Z" fill={colors[i % colors.length]} stroke="var(--color-ink)" strokeWidth="4" strokeLinejoin="round" />
//                         <ellipse cx="29" cy="34" rx="8" ry="14" fill="#fff" opacity=".55" transform="rotate(18 29 34)" />
//                         <text x="45" y="68" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff" stroke="var(--color-ink)" strokeWidth="3.5" paintOrder="stroke" style={{ fontFamily: "var(--font-display)" }}>
//                           {i + 1}
//                         </text>
//                       </svg>
//                     </motion.button>
//                   </div>
//                 ) : null}
//               </AnimatePresence>
//             </div>
//           );
//         })}

//         {bursts.map((b) => (
//           <div
//             key={b.id}
//             className="pointer-events-none absolute z-10 w-40 -translate-x-1/2 -translate-y-1/2"
//             style={{ left: b.x, top: b.y }}
//           >
//             <LottieBurst src={LOTTIE.balloonPop} />
//           </div>
//         ))}
//         {popped.length === 0 ? (
//           <div className="absolute inset-x-0 bottom-0">
//             <Hint>Tap a balloon!</Hint>
//           </div>
//         ) : null}
//       </div>

//       {/* the reason card */}
//       <div className="flex min-h-36 items-end gap-2">
//         <Mascot pose={SCENE_POSE.balloons} className="w-24 flex-none" />
//         <div className="relative flex min-h-28 flex-1 flex-col items-stretch justify-center gap-2">
//           <AnimatePresence mode="wait">
//             {shown !== null ? (
//               <motion.div
//                 key={shown}
//                 initial={{ scale: 0.6, rotate: -4, opacity: 0, y: 20 }}
//                 animate={{ scale: 1, rotate: -1.5, opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: -10, transition: { duration: 0.12 } }}
//                 transition={{ type: "spring", stiffness: 340, damping: 15 }}
//                 className="rounded-3xl border-[3px] border-ink bg-white p-4 text-left shadow-pop-sm"
//               >
//                 <span className="inline-block rounded-full border-2 border-ink bg-(--p-alt) px-2.5 py-0.5 font-display text-xs font-bold">
//                   Reason #{shown + 1}
//                 </span>
//                 <p className={`${HEAD} mt-1 text-xl leading-snug font-bold`}>{reasons[shown]}</p>
//               </motion.div>
//             ) : (
//               <p className="text-left font-hand text-2xl text-ink/70">Each balloon hides a reason we love you.</p>
//             )}
//           </AnimatePresence>
//           {done ? <NextButton onClick={next}>Keep going ➜</NextButton> : null}
//         </div>
//       </div>
//     </div>
//   );
// }





"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SCENE_POSE } from "@/lib/birthday/assets";
import { burst } from "@/lib/birthday/fx";
import { play } from "@/lib/birthday/sfx";
import { Mascot } from "../../Mascot";
import { HEAD, Hint, NextButton, type SceneProps } from "../ui";

const SPOTS: Record<number, { x: number; y: number }[]> = {
  1: [{ x: 50, y: 45 }],
  2: [{ x: 30, y: 34 }, { x: 70, y: 52 }],
  3: [{ x: 26, y: 28 }, { x: 74, y: 36 }, { x: 48, y: 64 }],
  4: [{ x: 27, y: 27 }, { x: 74, y: 31 }, { x: 31, y: 63 }, { x: 70, y: 67 }],
  5: [{ x: 24, y: 24 }, { x: 76, y: 27 }, { x: 50, y: 46 }, { x: 27, y: 68 }, { x: 73, y: 70 }],
};

/** The rubber bits and the word "POP!" that fly out when a balloon bursts. */
function Pop({ color }: { color: string }) {
  const bits = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 + (i % 2 ? 0.2 : 0);
    const d = 46 + (i % 3) * 16;
    return { x: Math.cos(a) * d, y: Math.sin(a) * d, r: (i * 73) % 360 };
  });
  return (
    <div className="pointer-events-none absolute top-[38%] left-1/2 size-0">
      {bits.map((b, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 1 }}
          animate={{ x: b.x, y: b.y + 14, rotate: b.r, opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="absolute -ml-2 -mt-1.5 h-3 w-4 rounded-[40%] border-2 border-ink"
          style={{ background: color }}
        />
      ))}
      <motion.span
        initial={{ scale: 0.3, opacity: 1, rotate: -10 }}
        animate={{ scale: 1.3, opacity: 0, rotate: 6 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute -ml-9 -mt-5 font-display text-3xl font-extrabold text-ink"
      >
        POP!
      </motion.span>
    </div>
  );
}

/** Moment 4: pop the balloons, each one reveals a reason. */
export function BalloonsScene({ gift, palette, next }: SceneProps) {
  const reasons = gift.reasons;
  const spots = SPOTS[Math.min(5, Math.max(1, reasons.length))];
  const colors = useMemo(() => [palette.main, palette.alt, palette.pop, "#06d6a0", "#ff8a3d"], [palette]);

  const [popped, setPopped] = useState<number[]>([]);
  const [shown, setShown] = useState<number | null>(null);
  const done = popped.length === reasons.length;

  const pop = (i: number, el: HTMLElement) => {
    if (popped.includes(i)) return;
    setPopped((p) => [...p, i]);
    setShown(i);
    play("balloonPop", { volume: 0.7, rate: 0.95 + Math.random() * 0.2 });
    const r = el.getBoundingClientRect();
    burst([colors[i % colors.length], "#ffffff", palette.alt], (r.left + r.width / 2) / window.innerWidth, (r.top + r.height / 2) / window.innerHeight, 0.3);
  };

  return (
    <div className="dots absolute inset-0 flex flex-col px-5 pt-20 pb-6 text-center">
      <h2 className={`${HEAD} text-4xl font-extrabold`}>
        Pop a balloon, <span className="marker">{gift.star.name}</span>
      </h2>
      <p className="mt-1 text-sm font-bold text-ink-soft">
        {popped.length} of {reasons.length} popped
      </p>

      <div className="relative mt-2 min-h-0 flex-1">
        {reasons.map((_, i) => {
          const s = spots[i];
          const isPopped = popped.includes(i);
          return (
            <div
              key={i}
              className="absolute"
              style={{ left: `${s.x}%`, top: `${s.y}%`, transform: "translate(-50%, -50%)" }}
            >
              {isPopped ? <Pop color={colors[i % colors.length]} /> : null}
              <AnimatePresence>
                {!isPopped ? (
                  <div className={i % 2 ? "animate-float-slow" : "animate-float"} style={{ animationDelay: `${i * -1.3}s` }}>
                    <motion.button
                      type="button"
                      aria-label={`Pop balloon ${i + 1}`}
                      initial={{ y: 400, scale: 0.7 }}
                      animate={{ y: 0, scale: 1 }}
                      exit={{ scale: 1.25, opacity: 0, transition: { duration: 0.08 } }}
                      transition={{ type: "spring", stiffness: 110, damping: 14, delay: 0.2 + i * 0.15 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={(e) => pop(i, e.currentTarget)}
                      className="block w-[5.5rem] cursor-pointer"
                    >
                      <svg viewBox="0 0 90 140" aria-hidden="true" className="w-full">
                        <path d="M45 118 C41 126 49 128 45 138" fill="none" stroke="var(--color-ink)" strokeWidth="3" strokeLinecap="round" />
                        <path d="M45 6 C80 6 88 40 80 66 C72 92 56 106 45 112 C34 106 18 92 10 66 C2 40 10 6 45 6Z" fill={colors[i % colors.length]} stroke="var(--color-ink)" strokeWidth="4" strokeLinejoin="round" />
                        <path d="M38 112 L45 122 L52 112Z" fill={colors[i % colors.length]} stroke="var(--color-ink)" strokeWidth="4" strokeLinejoin="round" />
                        <ellipse cx="29" cy="34" rx="8" ry="14" fill="#fff" opacity=".55" transform="rotate(18 29 34)" />
                        <text x="45" y="68" textAnchor="middle" fontSize="30" fontWeight="900" fill="#fff" stroke="var(--color-ink)" strokeWidth="3.5" paintOrder="stroke" style={{ fontFamily: "var(--font-display)" }}>
                          {i + 1}
                        </text>
                      </svg>
                    </motion.button>
                  </div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}

        {popped.length === 0 ? (
          <div className="absolute inset-x-0 bottom-0">
            <Hint>Tap a balloon!</Hint>
          </div>
        ) : null}
      </div>

      {/* the reason card */}
      <div className="flex min-h-36 items-end gap-2">
        <Mascot pose={SCENE_POSE.balloons} className="w-24 flex-none" />
        <div className="relative flex min-h-28 flex-1 flex-col items-stretch justify-center gap-2">
          <AnimatePresence mode="wait">
            {shown !== null ? (
              <motion.div
                key={shown}
                initial={{ scale: 0.6, rotate: -4, opacity: 0, y: 20 }}
                animate={{ scale: 1, rotate: -1.5, opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10, transition: { duration: 0.12 } }}
                transition={{ type: "spring", stiffness: 340, damping: 15 }}
                className="rounded-3xl border-[3px] border-ink bg-white p-4 text-left shadow-pop-sm"
              >
                <span className="inline-block rounded-full border-2 border-ink bg-(--p-alt) px-2.5 py-0.5 font-display text-xs font-bold">
                  Reason #{shown + 1}
                </span>
                <p className={`${HEAD} mt-1 text-xl leading-snug font-bold`}>{reasons[shown]}</p>
              </motion.div>
            ) : (
              <p className="text-left font-hand text-2xl text-ink/70">Each balloon hides a reason we love you.</p>
            )}
          </AnimatePresence>
          {done ? <NextButton onClick={next}>Keep going ➜</NextButton> : null}
        </div>
      </div>
    </div>
  );
}