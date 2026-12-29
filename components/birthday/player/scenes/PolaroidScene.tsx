// // "use client";

// // import { useState } from "react";
// // import { AnimatePresence, motion } from "framer-motion";
// // import { play } from "@/lib/birthday/sfx";
// // import { HEAD, Hint, NextButton, type SceneProps } from "../ui";

// // const PILE = [
// //   { x: -46, y: 20, r: -8 },
// //   { x: 40, y: 56, r: 6 },
// //   { x: -30, y: 118, r: -4 },
// //   { x: 48, y: 150, r: 9 },
// //   { x: -8, y: 196, r: -6 },
// // ];

// // function Camera({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
// //   return (
// //     <motion.button
// //       type="button"
// //       aria-label="Take the next photo"
// //       onClick={onClick}
// //       disabled={disabled}
// //       whileTap={{ scale: 0.94 }}
// //       animate={disabled ? { rotate: 0 } : { rotate: [-2, 2, -2] }}
// //       transition={disabled ? { duration: 0.2 } : { duration: 2.4, repeat: Infinity }}
// //       className="relative z-20 block w-56"
// //     >
// //       <svg viewBox="0 0 240 150" aria-hidden="true" className="w-full">
// //         <rect x="8" y="30" width="224" height="112" rx="26" fill="var(--p-main)" stroke="var(--color-ink)" strokeWidth="5" />
// //         <rect x="8" y="30" width="224" height="40" rx="26" fill="#fff" opacity=".25" />
// //         <rect x="26" y="12" width="56" height="26" rx="8" fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="5" />
// //         <circle cx="120" cy="88" r="40" fill="#3a1a6b" stroke="var(--color-ink)" strokeWidth="5" />
// //         <circle cx="120" cy="88" r="26" fill="#6b3fd4" stroke="var(--color-ink)" strokeWidth="4" />
// //         <circle cx="110" cy="78" r="8" fill="#fff" opacity=".8" />
// //         <circle cx="198" cy="52" r="9" fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="4" />
// //         <rect x="44" y="132" width="152" height="10" rx="5" fill="#2b1055" />
// //       </svg>
// //     </motion.button>
// //   );
// // }

// // /** Moment 5: an instant camera prints the photos one by one into a pile. */
// // export function PolaroidScene({ gift, photos, next }: SceneProps) {
// //   const list = gift.photos.filter((p) => photos[p.id]);
// //   const [printed, setPrinted] = useState(0);
// //   const [flash, setFlash] = useState(false);
// //   const [focus, setFocus] = useState<number | null>(null);
// //   const done = printed >= list.length;

// //   const snap = () => {
// //     if (done) return;
// //     play("cameraShutter", { volume: 0.9 });
// //     setFlash(true);
// //     setTimeout(() => setFlash(false), 220);
// //     setPrinted((n) => n + 1);
// //     setFocus(null);
// //   };

// //   return (
// //     <div className="dots absolute inset-0 flex flex-col items-center px-5 pt-20 pb-6 text-center">
// //       <h2 className={`${HEAD} text-4xl font-extrabold`}>
// //         Say <span className="marker">cheese!</span>
// //       </h2>

// //       <div className="relative mt-3 flex w-full flex-1 flex-col items-center">
// //         <Camera onClick={snap} disabled={done} />

// //         {/* printed photos */}
// //         <div className="relative -mt-3 h-[22rem] w-full">
// //           {list.slice(0, printed).map((p, i) => {
// //             const spot = PILE[i % PILE.length];
// //             const isFocus = focus === i;
// //             return (
// //               <motion.button
// //                 key={p.id}
// //                 type="button"
// //                 onClick={() => setFocus(isFocus ? null : i)}
// //                 initial={{ y: -150, x: 0, rotate: 0, scale: 0.7, opacity: 0 }}
// //                 animate={{ y: spot.y, x: spot.x, rotate: isFocus ? 0 : spot.r, scale: isFocus ? 1.14 : 1, opacity: 1 }}
// //                 transition={{ type: "spring", stiffness: 120, damping: 14 }}
// //                 style={{ zIndex: isFocus ? 40 : i + 1 }}
// //                 className="absolute top-0 left-1/2 -ml-[5.25rem] w-[10.5rem] cursor-pointer rounded-md border-[3px] border-ink bg-white p-2 pb-9 text-left shadow-pop-sm"
// //               >
// //                 {/* eslint-disable-next-line @next/next/no-img-element */}
// //                 <motion.img
// //                   src={photos[p.id]}
// //                   alt={p.caption || `Photo ${i + 1}`}
// //                   draggable={false}
// //                   initial={{ filter: "brightness(3) saturate(0)", opacity: 0.35 }}
// //                   animate={{ filter: "brightness(1) saturate(1)", opacity: 1 }}
// //                   transition={{ delay: 0.5, duration: 2.2, ease: "easeOut" }}
// //                   className="aspect-square w-full rounded-sm border-2 border-ink/20 object-cover"
// //                 />
// //                 <span className="absolute inset-x-2 bottom-1.5 truncate text-center font-hand text-xl leading-none text-ink">
// //                   {p.caption}
// //                 </span>
// //               </motion.button>
// //             );
// //           })}
// //         </div>
// //       </div>

// //       <div className="flex min-h-28 w-full flex-col items-center justify-end gap-2">
// //         {!done ? (
// //           <Hint>{printed === 0 ? "Tap the camera!" : `Photo ${printed} of ${list.length}. Tap again!`}</Hint>
// //         ) : (
// //           <>
// //             <p className="font-hand text-3xl text-ink/80">Tap a photo to take a closer look</p>
// //             <NextButton onClick={next}>Next ➜</NextButton>
// //           </>
// //         )}
// //       </div>

// //       <AnimatePresence>
// //         {flash ? (
// //           <motion.div
// //             initial={{ opacity: 0.95 }}
// //             animate={{ opacity: 0 }}
// //             exit={{ opacity: 0 }}
// //             transition={{ duration: 0.3 }}
// //             className="pointer-events-none absolute inset-0 z-30 bg-white"
// //           />
// //         ) : null}
// //       </AnimatePresence>
// //     </div>
// //   );
// // }







// "use client";

// import { useEffect, useRef, useState } from "react";
// import { AnimatePresence, motion } from "framer-motion";
// import { play } from "@/lib/birthday/sfx";
// import { HEAD, Hint, NextButton, type SceneProps } from "../ui";

// /* one polaroid is 168 wide and 196 tall before scaling */
// const PW = 168;
// const PH = 196;
// const TILT = [-3, 2.5, -2, 3, -2.5];

// /** A loose pile, used on phones where there isn't room to lay the photos out. */
// const PILE = [
//   { x: -46, y: 20, r: -8 },
//   { x: 40, y: 56, r: 6 },
//   { x: -30, y: 118, r: -4 },
//   { x: 48, y: 150, r: 9 },
//   { x: -8, y: 196, r: -6 },
// ];

// type Slot = { x: number; y: number; s: number; r: number };

// /**
//  * Where each photo ends up. On a big screen the photos are laid out in two
//  * columns and shrunk just enough to fit, so no caption is ever covered.
//  */
// function layout(n: number, w: number, h: number, wide: boolean): Slot[] {
//   if (!wide) return Array.from({ length: n }, (_, i) => ({ ...PILE[i % PILE.length], s: 1 }));
//   const gapX = 16;
//   const gapY = 14;
//   const rows = Math.ceil(n / 2);
//   const cols = n === 1 ? 1 : 2;
//   const fitH = (h - 8) / (rows * PH + (rows - 1) * gapY);
//   const fitW = (w - 16) / (cols * PW + (cols - 1) * gapX);
//   const s = Math.max(0.5, Math.min(1, fitH, fitW));
//   const total = rows * PH * s + (rows - 1) * gapY;
//   const top = Math.max(0, (h - total) / 2);
//   return Array.from({ length: n }, (_, i) => {
//     const row = Math.floor(i / 2);
//     const alone = row === rows - 1 && n % 2 === 1;
//     const side = i % 2 === 0 ? -1 : 1;
//     return {
//       x: alone ? 0 : (side * (PW * s + gapX)) / 2,
//       y: top + row * (PH * s + gapY),
//       s,
//       r: TILT[i % TILT.length],
//     };
//   });
// }

// function Camera({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
//   return (
//     <motion.button
//       type="button"
//       aria-label="Take the next photo"
//       onClick={onClick}
//       disabled={disabled}
//       whileTap={{ scale: 0.94 }}
//       animate={disabled ? { rotate: 0 } : { rotate: [-2, 2, -2] }}
//       transition={disabled ? { duration: 0.2 } : { duration: 2.4, repeat: Infinity }}
//       className="relative z-20 block w-52 flex-none"
//     >
//       <svg viewBox="0 0 240 150" aria-hidden="true" className="w-full">
//         <rect x="8" y="30" width="224" height="112" rx="26" fill="var(--p-main)" stroke="var(--color-ink)" strokeWidth="5" />
//         <rect x="8" y="30" width="224" height="40" rx="26" fill="#fff" opacity=".25" />
//         <rect x="26" y="12" width="56" height="26" rx="8" fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="5" />
//         <circle cx="120" cy="88" r="40" fill="#3a1a6b" stroke="var(--color-ink)" strokeWidth="5" />
//         <circle cx="120" cy="88" r="26" fill="#6b3fd4" stroke="var(--color-ink)" strokeWidth="4" />
//         <circle cx="110" cy="78" r="8" fill="#fff" opacity=".8" />
//         <circle cx="198" cy="52" r="9" fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="4" />
//         <rect x="44" y="132" width="152" height="10" rx="5" fill="#2b1055" />
//       </svg>
//     </motion.button>
//   );
// }

// /** Moment 5: an instant camera prints the photos one by one. */
// export function PolaroidScene({ gift, photos, next }: SceneProps) {
//   const list = gift.photos.filter((p) => photos[p.id]);
//   const [printed, setPrinted] = useState(0);
//   const [flash, setFlash] = useState(false);
//   const [focus, setFocus] = useState<number | null>(null);
//   const [box, setBox] = useState({ w: 360, h: 340, wide: false });
//   const area = useRef<HTMLDivElement>(null);
//   const done = printed >= list.length;

//   // measure the space the photos have, so the layout always fits it
//   useEffect(() => {
//     const el = area.current;
//     if (!el) return;
//     const measure = () =>
//       setBox({ w: el.clientWidth, h: el.clientHeight, wide: window.matchMedia("(min-width: 640px)").matches });
//     measure();
//     const ro = new ResizeObserver(measure);
//     ro.observe(el);
//     return () => ro.disconnect();
//   }, []);

//   const slots = layout(list.length, box.w, box.h, box.wide);

//   const snap = () => {
//     if (done) return;
//     play("cameraShutter", { volume: 0.6 });
//     setFlash(true);
//     setTimeout(() => setFlash(false), 220);
//     setPrinted((n) => n + 1);
//     setFocus(null);
//   };

//   return (
//     <div className="dots absolute inset-0 flex flex-col items-center px-5 pt-20 pb-6 text-center">
//       <h2 className={`${HEAD} text-4xl font-extrabold`}>
//         Say <span className="marker">cheese!</span>
//       </h2>

//       <div className="relative mt-3 flex min-h-0 w-full flex-1 flex-col items-center">
//         <Camera onClick={snap} disabled={done} />

//         {/* printed photos */}
//         <div ref={area} className="relative -mt-3 min-h-[20rem] w-full flex-1">
//           {list.slice(0, printed).map((p, i) => {
//             const slot = slots[i];
//             const isFocus = focus === i;
//             return (
//               <motion.button
//                 key={p.id}
//                 type="button"
//                 onClick={() => setFocus(isFocus ? null : i)}
//                 initial={{ y: -150, x: 0, rotate: 0, scale: 0.7, opacity: 0 }}
//                 animate={{ y: slot.y, x: slot.x, rotate: isFocus ? 0 : slot.r, scale: slot.s * (isFocus ? 1.12 : 1), opacity: 1 }}
//                 transition={{ type: "spring", stiffness: 120, damping: 14 }}
//                 style={{ zIndex: isFocus ? 40 : i + 1, width: PW, marginLeft: -PW / 2, transformOrigin: "50% 0%" }}
//                 className="absolute top-0 left-1/2 cursor-pointer rounded-md border-[3px] border-ink bg-white p-2 pb-9 text-left shadow-pop-sm"
//               >
//                 {/* eslint-disable-next-line @next/next/no-img-element */}
//                 <motion.img
//                   src={photos[p.id]}
//                   alt={p.caption || `Photo ${i + 1}`}
//                   draggable={false}
//                   initial={{ filter: "brightness(3) saturate(0)", opacity: 0.35 }}
//                   animate={{ filter: "brightness(1) saturate(1)", opacity: 1 }}
//                   transition={{ delay: 0.5, duration: 2.2, ease: "easeOut" }}
//                   className="aspect-square w-full rounded-sm border-2 border-ink/20 object-cover"
//                 />
//                 <span className="absolute inset-x-2 bottom-1.5 truncate text-center font-hand text-xl leading-none text-ink">
//                   {p.caption}
//                 </span>
//               </motion.button>
//             );
//           })}
//         </div>
//       </div>

//       <div className="flex min-h-28 w-full flex-col items-center justify-end gap-2">
//         {!done ? (
//           <Hint>{printed === 0 ? "Tap the camera!" : `Photo ${printed} of ${list.length}. Tap again!`}</Hint>
//         ) : (
//           <>
//             <p className="font-hand text-3xl text-ink/80">Tap a photo to take a closer look</p>
//             <NextButton onClick={next}>Next ➜</NextButton>
//           </>
//         )}
//       </div>

//       <AnimatePresence>
//         {flash ? (
//           <motion.div
//             initial={{ opacity: 0.95 }}
//             animate={{ opacity: 0 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: 0.3 }}
//             className="pointer-events-none absolute inset-0 z-30 bg-white"
//           />
//         ) : null}
//       </AnimatePresence>
//     </div>
//   );
// }





"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { play } from "@/lib/birthday/sfx";
import { HEAD, Hint, NextButton, type SceneProps } from "../ui";

/* one polaroid is 168 wide and 196 tall before scaling */
const PW = 168;
const PH = 196;

/** The pile: where each photo sits (before scaling). */
const PILE = [
  { x: -46, y: 20, r: -8 },
  { x: 40, y: 56, r: 6 },
  { x: -30, y: 118, r: -4 },
  { x: 48, y: 150, r: 9 },
  { x: -8, y: 196, r: -6 },
];

type Slot = { x: number; y: number; s: number; r: number };

/**
 * Where each photo lands: a loose pile, shrunk (or gently spread out) so the
 * whole pile always fits the space between the camera and the Next button.
 */
function layout(n: number, w: number, h: number): Slot[] {
  const used = Array.from({ length: n }, (_, i) => PILE[i % PILE.length]);
  const bottom = Math.max(...used.map((p) => p.y)) + PH + 10;
  const width = 2 * Math.max(...used.map((p) => Math.abs(p.x))) + PW + 24;
  const s = Math.max(0.4, Math.min(1.1, (h - 6) / bottom, w / width));
  // when there is spare height, spread the pile out a little so captions show
  const spread = Math.max(1, Math.min(1.3, (h - 6) / (bottom * s)));
  return used.map((p, i) => ({ x: p.x * s, y: p.y * s * spread, s, r: p.r + (i > 4 ? 2 : 0) }));
}

function Camera({ onClick, disabled }: { onClick: () => void; disabled: boolean }) {
  return (
    <motion.button
      type="button"
      aria-label="Take the next photo"
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: 0.94 }}
      animate={disabled ? { rotate: 0 } : { rotate: [-2, 2, -2] }}
      transition={disabled ? { duration: 0.2 } : { duration: 2.4, repeat: Infinity }}
      className="relative z-20 block w-40 flex-none sm:w-44"
    >
      <svg viewBox="0 0 240 150" aria-hidden="true" className="w-full">
        <rect x="8" y="30" width="224" height="112" rx="26" fill="var(--p-main)" stroke="var(--color-ink)" strokeWidth="5" />
        <rect x="8" y="30" width="224" height="40" rx="26" fill="#fff" opacity=".25" />
        <rect x="26" y="12" width="56" height="26" rx="8" fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="5" />
        <circle cx="120" cy="88" r="40" fill="#3a1a6b" stroke="var(--color-ink)" strokeWidth="5" />
        <circle cx="120" cy="88" r="26" fill="#6b3fd4" stroke="var(--color-ink)" strokeWidth="4" />
        <circle cx="110" cy="78" r="8" fill="#fff" opacity=".8" />
        <circle cx="198" cy="52" r="9" fill="var(--p-alt)" stroke="var(--color-ink)" strokeWidth="4" />
        <rect x="44" y="132" width="152" height="10" rx="5" fill="#2b1055" />
      </svg>
    </motion.button>
  );
}

/** Moment 5: an instant camera prints the photos one by one. */
export function PolaroidScene({ gift, photos, next }: SceneProps) {
  const list = gift.photos.filter((p) => photos[p.id]);
  const [printed, setPrinted] = useState(0);
  const [flash, setFlash] = useState(false);
  const [focus, setFocus] = useState<number | null>(null);
  const [box, setBox] = useState({ w: 360, h: 340 });
  const area = useRef<HTMLDivElement>(null);
  const done = printed >= list.length;

  // measure the space the photos have, so the layout always fits it
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    const measure = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const slots = layout(list.length, box.w, box.h);

  const snap = () => {
    if (done) return;
    play("cameraShutter", { volume: 0.6 });
    setFlash(true);
    setTimeout(() => setFlash(false), 220);
    setPrinted((n) => n + 1);
    setFocus(null);
  };

  return (
    <div className="dots absolute inset-0 flex flex-col items-center px-5 pt-16 pb-4 text-center">
      <h2 className={`${HEAD} text-3xl font-extrabold`}>
        Say <span className="marker">cheese!</span>
      </h2>

      <div className="relative mt-3 flex min-h-0 w-full flex-1 flex-col items-center">
        <Camera onClick={snap} disabled={done} />

        {/* printed photos */}
        <div ref={area} className="relative -mt-3 min-h-0 w-full flex-1">
          {list.slice(0, printed).map((p, i) => {
            const slot = slots[i];
            const isFocus = focus === i;
            return (
              <motion.button
                key={p.id}
                type="button"
                onClick={() => setFocus(isFocus ? null : i)}
                initial={{ y: -150, x: 0, rotate: 0, scale: 0.7, opacity: 0 }}
                animate={{ y: slot.y, x: slot.x, rotate: isFocus ? 0 : slot.r, scale: slot.s * (isFocus ? 1.12 : 1), opacity: 1 }}
                transition={{ type: "spring", stiffness: 120, damping: 14 }}
                style={{ zIndex: isFocus ? 40 : i + 1, width: PW, marginLeft: -PW / 2, transformOrigin: "50% 0%" }}
                className="absolute top-0 left-1/2 cursor-pointer rounded-md border-[3px] border-ink bg-white p-2 pb-9 text-left shadow-pop-sm"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <motion.img
                  src={photos[p.id]}
                  alt={p.caption || `Photo ${i + 1}`}
                  draggable={false}
                  initial={{ filter: "brightness(3) saturate(0)", opacity: 0.35 }}
                  animate={{ filter: "brightness(1) saturate(1)", opacity: 1 }}
                  transition={{ delay: 0.5, duration: 2.2, ease: "easeOut" }}
                  className="aspect-square w-full rounded-sm border-2 border-ink/20 object-cover"
                />
                <span className="absolute inset-x-2 bottom-1.5 truncate text-center font-hand text-xl leading-none text-ink">
                  {p.caption}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <div className="flex min-h-24 w-full flex-none flex-col items-center justify-end gap-1.5 pt-1">
        {!done ? (
          <Hint>{printed === 0 ? "Tap the camera!" : `Photo ${printed} of ${list.length}. Tap again!`}</Hint>
        ) : (
          <>
            <p className="font-hand text-2xl text-ink/80">Tap a photo to take a closer look</p>
            <NextButton onClick={next}>Next ➜</NextButton>
          </>
        )}
      </div>

      <AnimatePresence>
        {flash ? (
          <motion.div
            initial={{ opacity: 0.95 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pointer-events-none absolute inset-0 z-30 bg-white"
          />
        ) : null}
      </AnimatePresence>
    </div>
  );
}