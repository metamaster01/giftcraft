// "use client";

// import { useRef, useState } from "react";
// import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
// import { LOTTIE } from "@/lib/birthday/assets";
// import { burst, rain } from "@/lib/birthday/fx";
// import { play } from "@/lib/birthday/sfx";
// import { LottieBurst } from "../../LottieBurst";
// import { useLater } from "../hooks";
// import { HEAD, Hint, type SceneProps } from "../ui";

// /** Moment 1: pull the string on a party popper. */
// export function PopperScene({ gift, palette, next }: SceneProps) {
//   const [popped, setPopped] = useState(false);
//   const mouth = useRef<HTMLDivElement>(null);
//   const later = useLater();
//   const pull = useMotionValue(0);
//   const stringHeight = useTransform(pull, (v) => 34 + v);

//   const pop = () => {
//     if (popped) return;
//     setPopped(true);
//     play("popper", { volume: 1 });
//     const r = mouth.current?.getBoundingClientRect();
//     const x = r ? (r.left + r.width / 2) / window.innerWidth : 0.5;
//     const y = r ? (r.top + r.height / 2) / window.innerHeight : 0.35;
//     burst(palette.confetti, x, y, 1.3);
//     later(() => burst(palette.confetti, x, y, 0.8), 160);
//     later(() => rain(palette.confetti, 1400), 300);
//     later(next, 2300);
//   };

//   return (
//     <div className="dots absolute inset-0 flex flex-col items-center justify-between px-6 pt-20 pb-10 text-center">
//       <div>
//         <AnimatePresence mode="wait">
//           {!popped ? (
//             <motion.p
//               key="a"
//               exit={{ opacity: 0, y: -10 }}
//               className={`${HEAD} text-2xl font-bold text-ink/80`}
//             >
//               A little surprise for
//               <span className="mt-1 block text-5xl text-ink">
//                 <span className="marker">{gift.star.name}</span>
//               </span>
//             </motion.p>
//           ) : (
//             <motion.h1
//               key="b"
//               initial={{ scale: 0.3, rotate: -12, opacity: 0 }}
//               animate={{ scale: 1, rotate: -3, opacity: 1 }}
//               transition={{ type: "spring", stiffness: 300, damping: 12 }}
//               className={`${HEAD} text-7xl font-extrabold text-(--p-main) drop-shadow-[4px_4px_0_var(--color-ink)]`}
//             >
//               Surprise!
//             </motion.h1>
//           )}
//         </AnimatePresence>
//       </div>

//       <div className="relative flex h-[22rem] w-64 items-start justify-center">
//         {/* popper body */}
//         <motion.div
//           animate={popped ? { rotate: [-18, -30, -14], y: [0, 10, 0] } : { rotate: [-18, -22, -18] }}
//           transition={popped ? { duration: 0.5 } : { duration: 2.4, repeat: Infinity }}
//           className="relative z-10 origin-bottom"
//         >
//           <svg viewBox="0 0 200 250" className="h-72 w-56" aria-hidden="true">
//             <defs>
//               <clipPath id="cone">
//                 <path d="M100 236 L34 86 Q100 66 166 86 Z" />
//               </clipPath>
//             </defs>
//             <g clipPath="url(#cone)">
//               <rect x="0" y="60" width="200" height="190" fill="var(--p-main)" />
//               {[0, 1, 2, 3, 4].map((i) => (
//                 <rect key={i} x={-40 + i * 56} y="40" width="26" height="240" fill="var(--p-alt)" transform="rotate(24 100 150)" />
//               ))}
//               <circle cx="78" cy="130" r="5" fill="#fff" opacity=".8" />
//               <circle cx="122" cy="170" r="4" fill="#fff" opacity=".8" />
//               <circle cx="110" cy="104" r="4" fill="var(--p-pop)" />
//             </g>
//             <path d="M100 236 L34 86 Q100 66 166 86 Z" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinejoin="round" />
//             <ellipse cx="100" cy="82" rx="68" ry="15" fill="#3a1a6b" stroke="var(--color-ink)" strokeWidth="5" />
//             <ellipse cx="86" cy="79" rx="26" ry="4" fill="#fff" opacity=".18" />
//           </svg>
//           <div ref={mouth} className="absolute top-[26%] left-1/2 size-4 -translate-x-1/2" />
//           {/* the lottie burst sits over the mouth, behind the confetti */}
//           {popped ? <LottieBurst src={LOTTIE.popper} className="absolute -top-28 left-1/2 w-72 -translate-x-1/2" /> : null}
//         </motion.div>

//         {/* the string */}
//         {!popped ? (
//           <div className="absolute top-[255px] left-1/2 z-20 flex -translate-x-1/2 flex-col items-center">
//             <motion.div style={{ height: stringHeight }} className="w-[3px] bg-ink" />
//             <motion.button
//               type="button"
//               aria-label="Pull the string"
//               drag="y"
//               dragConstraints={{ top: 0, bottom: 120 }}
//               dragElastic={0.1}
//               dragSnapToOrigin
//               style={{ y: pull }}
//               onDragEnd={(_, info) => info.offset.y > 70 && pop()}
//               onTap={pop}
//               className="-mt-[3px] grid size-12 cursor-grab place-items-center rounded-full border-[5px] border-ink bg-(--p-alt) shadow-pop-sm active:cursor-grabbing"
//             >
//               <span className="size-4 rounded-full border-[3px] border-ink bg-white" />
//             </motion.button>
//           </div>
//         ) : null}
//       </div>

//       <div className="h-12">{!popped ? <Hint>Pull the string!</Hint> : null}</div>
//     </div>
//   );
// }




"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { burst } from "@/lib/birthday/fx";
import { play } from "@/lib/birthday/sfx";
import { useLater } from "../hooks";
import { HEAD, Hint, type SceneProps } from "../ui";

/* the cone is drawn in a 200 x 250 box, shown at 224 x 280 */
const W = 224;
const H = 280;
const TIP_Y = (236 / 250) * H; // where the narrow end of the cone is

/** Moment 1: pull the string on a party popper. */
export function PopperScene({ gift, palette, next }: SceneProps) {
  const [popped, setPopped] = useState(false);
  const later = useLater();
  const mouth = useRef<HTMLDivElement>(null);
  const pull = useMotionValue(0);
  const stringHeight = useTransform(pull, (v) => 26 + v);
  const squash = useTransform(pull, [0, 120], [1, 0.9]);

  const pop = () => {
    if (popped) return;
    setPopped(true);
    play("popper", { volume: 0.7 });
    const r = mouth.current?.getBoundingClientRect();
    const x = r ? (r.left + r.width / 2) / window.innerWidth : 0.5;
    const y = r ? (r.top + r.height / 2) / window.innerHeight : 0.35;
    burst(palette.confetti, x, y, 1.1);
    later(() => burst(palette.confetti, x, y, 0.5), 140);
    later(next, 2200);
  };

  return (
    <div className="dots absolute inset-0 flex flex-col items-center justify-between px-6 pt-20 pb-10 text-center">
      <div>
        <AnimatePresence mode="wait">
          {!popped ? (
            <motion.p key="a" exit={{ opacity: 0, y: -10 }} className={`${HEAD} text-2xl font-bold text-ink/80`}>
              A little surprise for
              <span className="mt-1 block text-5xl text-ink">
                <span className="marker">{gift.star.name}</span>
              </span>
            </motion.p>
          ) : (
            <motion.h1
              key="b"
              initial={{ scale: 0.3, rotate: -12, opacity: 0 }}
              animate={{ scale: 1, rotate: -3, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 12 }}
              className={`${HEAD} text-7xl font-extrabold text-(--p-main) drop-shadow-[4px_4px_0_var(--color-ink)]`}
            >
              Surprise!
            </motion.h1>
          )}
        </AnimatePresence>
      </div>

      {/* popper + string. Both are positioned from the same corner, so the string
          always hangs from the tip of the cone. */}
      <div className="relative" style={{ width: W, height: H + 100 }}>
        <motion.div
          style={{ scaleY: squash, transformOrigin: `50% ${TIP_Y}px` }}
          animate={popped ? { rotate: [0, -7, 3, 0], scaleY: [1, 0.9, 1.06, 1] } : { rotate: [-1.5, 1.5, -1.5] }}
          transition={popped ? { duration: 0.45 } : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-0"
        >
          <svg viewBox="0 0 200 250" width={W} height={H} className="block" aria-hidden="true">
            <defs>
              <clipPath id="cone">
                <path d="M100 236 L34 86 Q100 66 166 86 Z" />
              </clipPath>
            </defs>
            <g clipPath="url(#cone)">
              <rect x="0" y="60" width="200" height="190" fill="var(--p-main)" />
              {[0, 1, 2, 3, 4].map((i) => (
                <rect key={i} x={-40 + i * 56} y="40" width="26" height="240" fill="var(--p-alt)" transform="rotate(24 100 150)" />
              ))}
              <circle cx="78" cy="130" r="5" fill="#fff" opacity=".8" />
              <circle cx="122" cy="170" r="4" fill="#fff" opacity=".8" />
              <circle cx="110" cy="104" r="4" fill="var(--p-pop)" />
            </g>
            <path d="M100 236 L34 86 Q100 66 166 86 Z" fill="none" stroke="var(--color-ink)" strokeWidth="5" strokeLinejoin="round" />
            <ellipse cx="100" cy="82" rx="68" ry="15" fill="#3a1a6b" stroke="var(--color-ink)" strokeWidth="5" />
            <ellipse cx="86" cy="79" rx="26" ry="4" fill="#fff" opacity=".18" />
            {/* the little knot where the string is tied on */}
            <circle cx="100" cy="236" r="6" fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="4" />
          </svg>
          <div ref={mouth} className="absolute size-4" style={{ left: W / 2 - 8, top: (82 / 250) * H - 8 }} />
        </motion.div>

        {/* the string hangs from the knot */}
        {!popped ? (
          <div className="absolute flex flex-col items-center" style={{ left: W / 2 - 24, top: TIP_Y + 2, width: 48 }}>
            <motion.div style={{ height: stringHeight }} className="w-[3px] bg-ink" />
            <motion.button
              type="button"
              aria-label="Pull the string"
              drag="y"
              dragConstraints={{ top: 0, bottom: 120 }}
              dragElastic={0.1}
              dragSnapToOrigin
              style={{ y: pull }}
              onDragEnd={(_, info) => info.offset.y > 70 && pop()}
              onTap={pop}
              className="-mt-[3px] grid size-12 cursor-grab place-items-center rounded-full border-[5px] border-ink bg-(--p-alt) shadow-pop-sm active:cursor-grabbing"
            >
              <span className="size-4 rounded-full border-[3px] border-ink bg-white" />
            </motion.button>
          </div>
        ) : null}
      </div>

      <div className="h-12">{!popped ? <Hint>Pull the string!</Hint> : null}</div>
    </div>
  );
}