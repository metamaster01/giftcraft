// "use client";

// import { useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { SCENE_POSE } from "@/lib/birthday/assets";
// import { burst, rain } from "@/lib/birthday/fx";
// import { play } from "@/lib/birthday/sfx";
// import { Mascot } from "../../Mascot";
// import { BirthdayCake, flamePercents } from "../BirthdayCake";
// import { useBlowDetector, useLater } from "../hooks";
// import { HEAD, Hint, NextButton, type SceneProps } from "../ui";

// type Stage = "unlit" | "striking" | "lit" | "out";

// /**
//  * Moment 3: light the candles with a match, make a wish, blow them out.
//  * Blowing works two ways: tap the button, or (if the person allows the mic)
//  * actually blow into the phone.
//  */
// export function CakeScene({ gift, palette, next }: SceneProps) {
//   const [stage, setStage] = useState<Stage>("unlit");
//   const [mic, setMic] = useState(false);
//   const [strike, setStrike] = useState({ x: -120, y: -110 });
//   const box = useRef<HTMLDivElement>(null);
//   const later = useLater();

//   const light = () => {
//     if (stage !== "unlit") return;
//     const r = box.current?.getBoundingClientRect();
//     if (r) setStrike({ x: -(r.width / 2 - 28), y: -(r.height * 0.34) });
//     setStage("striking");
//     play("matchStrike", { volume: 0.9 });
//     later(() => setStage("lit"), 900);
//   };

//   const blow = () => {
//     if (stage !== "lit") return;
//     setMic(false);
//     setStage("out");
//     play("cheer", { volume: 0.8 });
//     burst(palette.confetti, 0.5, 0.45, 1.2);
//     later(() => rain(palette.confetti, 1800), 250);
//   };

//   const micStatus = useBlowDetector(mic && stage === "lit", blow);
//   const flames = flamePercents(gift.star.age);
//   const lit = stage === "lit" || stage === "striking";

//   return (
//     <div className="dots absolute inset-0 flex flex-col items-center px-5 pt-20 pb-6 text-center">
//       <h2 className={`${HEAD} text-4xl font-extrabold text-ink`}>
//         {stage === "out" ? (
//           <motion.span initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 12 }} className="inline-block text-(--p-main) drop-shadow-[3px_3px_0_var(--color-ink)]">
//             Wish granted! ✨
//           </motion.span>
//         ) : (
//           <>
//             Make a wish, <span className="marker">{gift.star.name}</span>
//           </>
//         )}
//       </h2>

//       {/* cake */}
//       <div
//         ref={box}
//         onClick={stage === "unlit" ? light : undefined}
//         className={`relative mt-4 w-[min(86%,330px)] flex-none ${stage === "unlit" ? "cursor-pointer" : ""}`}
//       >
//         <BirthdayCake age={gift.star.age} flavour={gift.cake.flavour} lit={lit} />

//         {/* smoke after blowing */}
//         {stage === "out"
//           ? flames.map((f, i) =>
//               [0, 1, 2].map((k) => (
//                 <motion.span
//                   key={`${i}-${k}`}
//                   initial={{ opacity: 0.7, scale: 0.4, y: 0 }}
//                   animate={{ opacity: 0, scale: 1.6, y: -50 - k * 14, x: (k - 1) * 10 }}
//                   transition={{ duration: 1.4, delay: i * 0.05 + k * 0.12 }}
//                   className="pointer-events-none absolute size-4 rounded-full bg-ink/25"
//                   style={{ left: `${f.x}%`, top: `${f.y}%`, marginLeft: -8 }}
//                 />
//               )),
//             )
//           : null}

//         {/* the match: rests at the bottom-right of the cake, then flies up to the candles */}
//         <AnimatePresence>
//           {stage === "unlit" || stage === "striking" ? (
//             <motion.button
//               type="button"
//               aria-label="Light the candles with the match"
//               onClick={(e) => {
//                 e.stopPropagation();
//                 light();
//               }}
//               initial={{ opacity: 0, scale: 0.6, rotate: 25 }}
//               animate={
//                 stage === "striking"
//                   ? { x: [0, strike.x * 0.5, strike.x], y: [0, strike.y * 0.2, strike.y], rotate: [25, 0, -35], opacity: 1, scale: 1.15 }
//                   : { x: 0, y: [0, -8, 0], rotate: 25, opacity: 1, scale: 1 }
//               }
//               exit={{ opacity: 0, y: strike.y - 60, transition: { duration: 0.25 } }}
//               transition={stage === "striking" ? { duration: 0.8, ease: "easeInOut" } : { duration: 1.6, repeat: Infinity }}
//               className="absolute right-4 bottom-2 z-10 w-10 origin-bottom drop-shadow-[3px_3px_0_rgba(43,16,85,0.25)]"
//             >
//               <svg viewBox="0 0 40 150" aria-hidden="true">
//                 <rect x="15" y="30" width="10" height="116" rx="4" fill="#e0a95a" stroke="var(--color-ink)" strokeWidth="4" />
//                 <ellipse cx="20" cy="26" rx="12" ry="14" fill="var(--p-main)" stroke="var(--color-ink)" strokeWidth="4" />
//                 {stage === "striking" ? (
//                   <g className="animate-flicker origin-bottom [transform-box:fill-box]">
//                     <path d="M20 14 C8 2 14 -14 20 -30 C26 -14 32 2 20 14Z" fill="#ffb703" stroke="var(--color-ink)" strokeWidth="3" />
//                   </g>
//                 ) : null}
//               </svg>
//             </motion.button>
//           ) : null}
//         </AnimatePresence>
//       </div>

//       {/* hamster peeking in */}
//       <motion.div
//         key={stage === "out" ? "after" : "before"}
//         initial={{ y: 80, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ type: "spring", stiffness: 220, damping: 14 }}
//         className="pointer-events-none absolute bottom-3 left-1 w-28"
//       >
//         <Mascot pose={stage === "out" ? SCENE_POSE.cakeAfter : SCENE_POSE.cakeBefore} className="w-full" />
//       </motion.div>

//       {/* actions */}
//       <div className="mt-auto flex min-h-32 w-full flex-col items-center justify-end gap-3 pl-24">
//         {stage === "unlit" ? (
//           <>
//             <Hint>Tap the match or the cake to light the candles</Hint>
//             <p className="text-sm font-bold text-ink-soft">
//               {gift.star.age <= 8 ? `${gift.star.age} candle${gift.star.age > 1 ? "s" : ""}, one for every year` : `${gift.star.age} years, one big number`}
//             </p>
//           </>
//         ) : null}

//         {stage === "lit" ? (
//           <>
//             {gift.cake.wish ? (
//               <motion.p
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="max-w-[16rem] rounded-2xl border-[3px] border-ink bg-white px-4 py-2 font-hand text-2xl leading-tight shadow-pop-sm"
//               >
//                 “{gift.cake.wish}”
//               </motion.p>
//             ) : (
//               <Hint>Close your eyes. Make a wish…</Hint>
//             )}
//             <motion.button
//               type="button"
//               onClick={blow}
//               initial={{ scale: 0.6, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               transition={{ type: "spring", stiffness: 300, damping: 14, delay: 0.5 }}
//               className="btn bg-(--p-main) text-(--p-on-main)"
//             >
//               Blow them out! 💨
//             </motion.button>
//             <button
//               type="button"
//               onClick={() => setMic((m) => !m)}
//               className="text-sm font-bold text-ink-soft underline decoration-dotted underline-offset-4"
//             >
//               {micStatus === "listening"
//                 ? "🎤 Listening… blow into your phone!"
//                 : micStatus === "denied"
//                   ? "Mic is blocked. Just tap the button!"
//                   : "or blow into your phone's mic 🎤"}
//             </button>
//           </>
//         ) : null}

//         {stage === "out" ? (
//           <>
//             <p className="font-hand text-3xl text-ink/80">Hope every wish comes true</p>
//             <NextButton onClick={next} delay={0.8}>
//               What&apos;s next? 🎁
//             </NextButton>
//           </>
//         ) : null}
//       </div>
//     </div>
//   );
// }







"use client";

import { motion } from "framer-motion";
import { BirthdayCake, flamePercents } from "../BirthdayCake";
import { CakeStage } from "./CakeStage";
import type { SceneProps } from "../ui";

/** The drawn (2D) cake. Works everywhere and is tiny. */
export function CakeScene(props: SceneProps) {
  const { gift } = props;
  const flames = flamePercents(gift.star.age);
  return (
    <CakeStage
      scene={props}
      boxClass="w-[min(86%,330px)]"
      cake={({ stage, lit }) => (
        <>
          <BirthdayCake age={gift.star.age} flavour={gift.cake.flavour} lit={lit} />
          {/* smoke after blowing */}
          {stage === "out"
            ? flames.map((f, i) =>
                [0, 1, 2].map((k) => (
                  <motion.span
                    key={`${i}-${k}`}
                    initial={{ opacity: 0.7, scale: 0.4, y: 0 }}
                    animate={{ opacity: 0, scale: 1.6, y: -50 - k * 14, x: (k - 1) * 10 }}
                    transition={{ duration: 1.4, delay: i * 0.05 + k * 0.12 }}
                    className="pointer-events-none absolute size-4 rounded-full bg-ink/25"
                    style={{ left: `${f.x}%`, top: `${f.y}%`, marginLeft: -8 }}
                  />
                )),
              )
            : null}
        </>
      )}
    />
  );
}