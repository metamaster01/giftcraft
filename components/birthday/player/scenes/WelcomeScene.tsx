// "use client";

// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { SCENE_POSE } from "@/lib/birthday/assets";
// import { rain } from "@/lib/birthday/fx";
// import { play } from "@/lib/birthday/sfx";
// import { Balloon, Star, Heart, Sparkle } from "@/components/landing/art";
// import { Mascot } from "../../Mascot";
// import { useLater } from "../hooks";
// import { HEAD, NextButton, type SceneProps } from "../ui";

// function burstPoints(n = 14, outer = 50, inner = 40) {
//   return Array.from({ length: n * 2 }, (_, i) => {
//     const a = (Math.PI * i) / n;
//     const r = i % 2 ? inner : outer;
//     return `${(50 + r * Math.sin(a)).toFixed(1)},${(50 - r * Math.cos(a)).toFixed(1)}`;
//   }).join(" ");
// }

// const sizeFor = (len: number) => (len <= 6 ? "text-7xl" : len <= 10 ? "text-6xl" : len <= 14 ? "text-5xl" : "text-4xl");

// /** Moment 2: the name bounces in, the hamster jumps up. */
// export function WelcomeScene({ gift, palette, next }: SceneProps) {
//   const [pose, setPose] = useState<"welcome" | "welcomeAfter">("welcome");
//   const later = useLater();

//   useEffect(() => {
//     play("cheer", { volume: 0.55 });
//     rain(palette.confetti, 1200);
//     later(() => setPose("welcomeAfter"), 1300);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const words = gift.star.name.split(/\s+/).filter(Boolean);
//   let letterIndex = 0;

//   return (
//     <div className="dots absolute inset-0 overflow-hidden text-center">
//       {/* floaters */}
//       <Balloon color="var(--p-pop)" className="absolute top-24 left-4 w-14 animate-float" />
//       <Balloon color="var(--p-alt)" className="absolute top-40 right-3 w-12 animate-float-slow" />
//       <Star color="var(--p-alt)" className="absolute top-[38%] left-5 w-9 animate-twinkle" />
//       <Heart color="var(--p-main)" className="absolute top-[30%] right-6 w-9 animate-bob" />
//       <Sparkle className="absolute top-[52%] right-8 w-8 animate-twinkle" />

//       <div className="absolute inset-x-0 top-20 flex flex-col items-center px-5">
//         <motion.p
//           initial={{ y: -30, opacity: 0 }}
//           animate={{ y: 0, opacity: 1 }}
//           transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
//           className={`${HEAD} text-3xl font-extrabold tracking-wide text-ink uppercase`}
//         >
//           Happy Birthday
//         </motion.p>

//         <div className={`${HEAD} mt-2 flex flex-wrap justify-center gap-x-4 font-extrabold leading-[0.95] ${sizeFor(gift.star.name.length)}`}>
//           {words.map((word, wi) => (
//             <span key={wi} className="inline-flex whitespace-nowrap">
//               {word.split("").map((ch, ci) => {
//                 const i = letterIndex++;
//                 return (
//                   <motion.span
//                     key={ci}
//                     initial={{ y: -240, rotate: -25 + (i % 3) * 20, opacity: 0 }}
//                     animate={{ y: 0, rotate: 0, opacity: 1 }}
//                     transition={{ type: "spring", stiffness: 340, damping: 11, delay: 0.35 + i * 0.07 }}
//                     className="inline-block text-(--p-main) drop-shadow-[4px_4px_0_var(--color-ink)]"
//                   >
//                     <motion.span
//                       className="inline-block"
//                       animate={{ y: [0, -8, 0] }}
//                       transition={{ duration: 1.8, repeat: Infinity, delay: 1.5 + i * 0.1, ease: "easeInOut" }}
//                     >
//                       {ch}
//                     </motion.span>
//                   </motion.span>
//                 );
//               })}
//             </span>
//           ))}
//         </div>

//         <motion.div
//           initial={{ scale: 0, rotate: -40 }}
//           animate={{ scale: 1, rotate: -8 }}
//           transition={{ type: "spring", stiffness: 260, damping: 10, delay: 0.9 }}
//           className="relative mt-5 grid size-28 place-items-center"
//         >
//           <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
//             <polygon points={burstPoints()} fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
//           </svg>
//           <span className={`${HEAD} relative text-center leading-none font-extrabold text-ink`}>
//             <span className="block text-xs tracking-wider uppercase">turning</span>
//             <span className="block text-5xl">{gift.star.age}</span>
//           </span>
//         </motion.div>

//         <motion.p
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 1.3 }}
//           className="mt-4 font-hand text-3xl text-ink/80"
//         >
//           with love from {gift.from.name}
//         </motion.p>
//       </div>

//       {/* hamster */}
//       <motion.div
//         initial={{ y: 320 }}
//         animate={{ y: 0 }}
//         transition={{ type: "spring", stiffness: 180, damping: 11, delay: 0.7 }}
//         className="absolute bottom-24 left-1/2 w-44 -translate-x-1/2"
//       >
//         <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 1.6, repeat: Infinity, delay: 1.8 }}>
//           <Mascot pose={SCENE_POSE[pose]} className="w-full" />
//         </motion.div>
//       </motion.div>

//       <div className="absolute inset-x-0 bottom-6 flex justify-center">
//         <NextButton onClick={next} delay={1.7}>
//           Let&apos;s party! 🎉
//         </NextButton>
//       </div>
//     </div>
//   );
// }






"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SCENE_POSE } from "@/lib/birthday/assets";
import { Balloon, Star, Heart, Sparkle } from "@/components/landing/art";
import { Mascot } from "../../Mascot";
import { useLater } from "../hooks";
import { HEAD, NextButton, type SceneProps } from "../ui";

function burstPoints(n = 14, outer = 50, inner = 40) {
  return Array.from({ length: n * 2 }, (_, i) => {
    const a = (Math.PI * i) / n;
    const r = i % 2 ? inner : outer;
    return `${(50 + r * Math.sin(a)).toFixed(1)},${(50 - r * Math.cos(a)).toFixed(1)}`;
  }).join(" ");
}

const sizeFor = (len: number) => (len <= 6 ? "text-7xl" : len <= 10 ? "text-6xl" : len <= 14 ? "text-5xl" : "text-4xl");

/** Moment 2: the name bounces in, the hamster jumps up. */
export function WelcomeScene({ gift, next }: SceneProps) {
  const [pose, setPose] = useState<"welcome" | "welcomeAfter">("welcome");
  const later = useLater();

  useEffect(() => {
    later(() => setPose("welcomeAfter"), 1300);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const words = gift.star.name.split(/\s+/).filter(Boolean);
  let letterIndex = 0;

  return (
    <div className="dots absolute inset-0 overflow-hidden text-center">
      {/* floaters */}
      <Balloon color="var(--p-pop)" className="absolute top-24 left-4 w-14 animate-float" />
      <Balloon color="var(--p-alt)" className="absolute top-40 right-3 w-12 animate-float-slow" />
      <Star color="var(--p-alt)" className="absolute top-[38%] left-5 w-9 animate-twinkle" />
      <Heart color="var(--p-main)" className="absolute top-[30%] right-6 w-9 animate-bob" />
      <Sparkle className="absolute top-[52%] right-8 w-8 animate-twinkle" />

      <div className="absolute inset-x-0 top-20 flex flex-col items-center px-5">
        <motion.p
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
          className={`${HEAD} text-3xl font-extrabold tracking-wide text-ink uppercase`}
        >
          Happy Birthday
        </motion.p>

        <div className={`${HEAD} mt-2 flex flex-wrap justify-center gap-x-4 font-extrabold leading-[0.95] ${sizeFor(gift.star.name.length)}`}>
          {words.map((word, wi) => (
            <span key={wi} className="inline-flex whitespace-nowrap">
              {word.split("").map((ch, ci) => {
                const i = letterIndex++;
                return (
                  <motion.span
                    key={ci}
                    initial={{ y: -240, rotate: -25 + (i % 3) * 20, opacity: 0 }}
                    animate={{ y: 0, rotate: 0, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 340, damping: 11, delay: 0.35 + i * 0.07 }}
                    className="inline-block text-(--p-main) drop-shadow-[4px_4px_0_var(--color-ink)]"
                  >
                    <motion.span
                      className="inline-block"
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, delay: 1.5 + i * 0.1, ease: "easeInOut" }}
                    >
                      {ch}
                    </motion.span>
                  </motion.span>
                );
              })}
            </span>
          ))}
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: -8 }}
          transition={{ type: "spring", stiffness: 260, damping: 10, delay: 0.9 }}
          className="relative mt-5 grid size-28 place-items-center"
        >
          <svg viewBox="0 0 100 100" className="absolute inset-0 animate-spin-slow" aria-hidden="true">
            <polygon points={burstPoints()} fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <span className={`${HEAD} relative text-center leading-none font-extrabold text-ink`}>
            <span className="block text-xs tracking-wider uppercase">turning</span>
            <span className="block text-5xl">{gift.star.age}</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="mt-4 font-hand text-3xl text-ink/80"
        >
          with love from {gift.from.name}
        </motion.p>
      </div>

      {/* hamster */}
      <motion.div
        initial={{ y: 320 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 180, damping: 11, delay: 0.7 }}
        className="absolute bottom-24 left-1/2 w-44 -translate-x-1/2"
      >
        {/* the hamster file is already animated, so it is shown as it is */}
        <Mascot pose={SCENE_POSE[pose]} className="w-full" />
      </motion.div>

      <div className="absolute inset-x-0 bottom-6 flex justify-center">
        <NextButton onClick={next} delay={1.7}>
          Let&apos;s party! 🎉
        </NextButton>
      </div>
    </div>
  );
}
