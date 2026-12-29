// "use client";

// import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
// import { CAKE_STYLE, CLIPS } from "@/lib/birthday/assets";
// import { fontOf, paletteOf, type Gift } from "@/lib/birthday/gift";
// import { startMusic, stopMusic } from "@/lib/birthday/music";
// import { isMuted, preload, setMuted, stopAll } from "@/lib/birthday/sfx";
// import { resetConfetti } from "@/lib/birthday/fx";
// import { playTransition, type TransitionId } from "./transitions";
// import type { SceneProps } from "./ui";
// import { PopperScene } from "./scenes/PopperScene";
// import { WelcomeScene } from "./scenes/WelcomeScene";
// import { CakeScene } from "./scenes/CakeScene";
// import { CakeScene3D, prefetchCake3D } from "./scenes/CakeScene3D";
// import { ClipScene } from "./scenes/ClipScene";
// import { BalloonsScene } from "./scenes/BalloonsScene";
// import { PolaroidScene } from "./scenes/PolaroidScene";
// import { LetterScene } from "./scenes/LetterScene";
// import { FinaleScene } from "./scenes/FinaleScene";

// /**
//  * The birthday player. It receives one gift object and walks through the
//  * scenes, moving between them with a transition.
//  *
//  * To add a scene: write the component, add its id to SCENES, add it to
//  * `plan()` (the order and the rules for when it is skipped) and add a line to
//  * VIEW and ENTER below.
//  */

// type SceneId = "popper" | "welcome" | "cake" | "balloons" | "polaroids" | "clip" | "letter" | "finale";

// const VIEW: Record<SceneId, (p: SceneProps) => React.ReactNode> = {
//   popper: (p) => <PopperScene {...p} />,
//   welcome: (p) => <WelcomeScene {...p} />,
//   cake: (p) => (CAKE_STYLE === "3d" ? <CakeScene3D {...p} /> : <CakeScene {...p} />),
//   balloons: (p) => <BalloonsScene {...p} />,
//   polaroids: (p) => <PolaroidScene {...p} />,
//   clip: (p) => <ClipScene {...p} />,
//   letter: (p) => <LetterScene {...p} />,
//   finale: (p) => <FinaleScene {...p} />,
// };

// /** The transition played when each scene appears. */
// const ENTER: Record<SceneId, TransitionId> = {
//   popper: "dissolve",
//   welcome: "dissolve",
//   cake: "iris",
//   balloons: "spotlight",
//   polaroids: "balloons", // balloons lift the screen away
//   clip: "push",
//   letter: "iris",
//   finale: "spotlight",
// };

// /** Which scenes this particular gift contains, in order. */
// export function plan(gift: Gift, photos: Record<string, string>, has: { clip: boolean }): SceneId[] {
//   const hasPhotos = gift.photos.some((p) => photos[p.id]);
//   return [
//     "popper",
//     "welcome",
//     "cake",
//     ...(gift.reasons.length > 0 ? (["balloons"] as const) : []),
//     ...(hasPhotos ? (["polaroids"] as const) : []),
//     ...(has.clip ? (["clip"] as const) : []),
//     ...(gift.letter.length > 0 ? (["letter"] as const) : []),
//     "finale",
//   ];
// }

// export type PlayerProps = {
//   gift: Gift;
//   photos: Record<string, string>;
//   mode?: "preview" | "live";
//   replyUrl?: string;
//   /** preview only: the "back to editing" button */
//   onBack?: () => void;
// };

// export function Player({ gift, photos, mode = "live", replyUrl, onBack }: PlayerProps) {
//   const palette = paletteOf(gift.look.palette);
//   const font = fontOf(gift.look.font);
//   const [clipOk, setClipOk] = useState(false);
//   const scenes = useMemo(() => plan(gift, photos, { clip: clipOk }), [gift, photos, clipOk]);
//   const musicStarted = useRef(false);

//   const [index, setIndex] = useState(0);
//   const [busy, setBusy] = useState(false);
//   const [muted, setMutedState] = useState(false);
//   const indexRef = useRef(0);
//   const busyRef = useRef(false);
//   const overlay = useRef<HTMLDivElement>(null);
//   const origin = useRef({ x: 50, y: 50 });

//   useEffect(() => {
//     preload(["popper", "balloonPop", "matchStrike", "cameraShutter", "paperRustle", "penScribble", "cheer", "fireworks"]);
//     setMutedState(isMuted());
//     return () => {
//       stopAll();
//       stopMusic();
//       resetConfetti();
//     };
//   }, []);

//   // start fetching the 3D cake while the first scenes play, so it is ready in time
//   useEffect(() => {
//     if (CAKE_STYLE === "3d") prefetchCake3D();
//   }, []);

//   // only offer the video scene if the video file really exists in public/
//   useEffect(() => {
//     let alive = true;
//     (async () => {
//       for (const c of CLIPS.cat) {
//         try {
//           const r = await fetch(c.src, { method: "HEAD" });
//           if (r.ok && !(r.headers.get("content-type") ?? "").includes("text/html")) {
//             if (alive) setClipOk(true);
//             return;
//           }
//         } catch {
//           /* try the next source */
//         }
//       }
//     })();
//     return () => {
//       alive = false;
//     };
//   }, []);

//   const go = useCallback(
//     (to: number) => {
//       const el = overlay.current;
//       if (busyRef.current || !el || to < 0 || to >= scenes.length) return;
//       busyRef.current = true;
//       setBusy(true);
//       const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
//       void playTransition(
//         ENTER[scenes[to]],
//         el,
//         { origin: origin.current, accent: palette.main, colors: palette.confetti },
//         () => {
//           resetConfetti();
//           indexRef.current = to;
//           setIndex(to);
//         },
//         reduced,
//       ).finally(() => {
//         busyRef.current = false;
//         setBusy(false);
//       });
//     },
//     [scenes, palette.main, palette.confetti],
//   );

//   const next = useCallback(() => go(indexRef.current + 1), [go]);
//   const replay = useCallback(() => {
//     origin.current = { x: 50, y: 50 };
//     go(0);
//   }, [go]);

//   const current = scenes[Math.min(index, scenes.length - 1)];
//   const sceneProps: SceneProps = { gift, photos, palette, next, replay, replyUrl, mode };

//   const vars = {
//     "--p-bg": palette.bg,
//     "--p-main": palette.main,
//     "--p-on-main": palette.onMain,
//     "--p-alt": palette.alt,
//     "--p-pop": palette.pop,
//     "--p-font": font.css,
//   } as CSSProperties;

//   return (
//     <div
//       style={vars}
//       onPointerDownCapture={(e) => {
//         // browsers only allow sound after a tap, so the music starts on the first one
//         if (!musicStarted.current) {
//           musicStarted.current = true;
//           startMusic(gift.look.song);
//         }
//         const r = e.currentTarget.getBoundingClientRect();
//         origin.current = {
//           x: Math.round(((e.clientX - r.left) / r.width) * 100),
//           y: Math.round(((e.clientY - r.top) / r.height) * 100),
//         };
//       }}
//       className={`relative isolate mx-auto w-full max-w-[460px] touch-manipulation overflow-hidden bg-(--p-bg) text-ink sm:my-4 sm:h-[min(880px,calc(100dvh-2rem))] ${mode === "preview" ? "h-full" : "h-dvh"} sm:rounded-[2.5rem] sm:border-[3px] sm:border-ink sm:shadow-pop-lg`}
//     >
//       {/* top bar */}
//       <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center gap-3 px-4 pt-4">
//         {mode === "preview" && onBack ? (
//           <button
//             type="button"
//             onClick={onBack}
//             className="pointer-events-auto rounded-full border-[3px] border-ink bg-white px-3 py-1 font-display text-sm font-bold shadow-pop-sm"
//           >
//             ← Edit
//           </button>
//         ) : null}
//         <div className="flex flex-1 items-center gap-1.5" aria-label={`Scene ${index + 1} of ${scenes.length}`}>
//           {scenes.map((s, i) => (
//             <span
//               key={s}
//               className={`h-2 flex-1 rounded-full border-2 border-ink transition-colors duration-300 ${
//                 i <= index ? "bg-(--p-main)" : "bg-white/70"
//               }`}
//             />
//           ))}
//         </div>
//         <button
//           type="button"
//           aria-label={muted ? "Turn sound on" : "Turn sound off"}
//           onClick={() => {
//             setMuted(!muted);
//             setMutedState(!muted);
//           }}
//           className="pointer-events-auto grid size-9 place-items-center rounded-full border-[3px] border-ink bg-white text-base shadow-pop-sm"
//         >
//           {muted ? "🔇" : "🔊"}
//         </button>
//       </div>

//       {/* the scene */}
//       <div key={`${current}`} className="absolute inset-0">
//         {VIEW[current](sceneProps)}
//       </div>

//       {/* transition panel + a shield so taps can't land mid-transition */}
//       <div ref={overlay} className="pointer-events-none absolute inset-0 z-50" style={{ visibility: "hidden" }} />
//       {busy ? <div className="absolute inset-0 z-[55]" /> : null}
//     </div>
//   );
// }







"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { CAKE_STYLE, CLIPS } from "@/lib/birthday/assets";
import { fontOf, paletteOf, type Gift } from "@/lib/birthday/gift";
import { startMusic, stopMusic } from "@/lib/birthday/music";
import { isMuted, preload, setMuted, stopAll } from "@/lib/birthday/sfx";
import { resetConfetti } from "@/lib/birthday/fx";
import { playTransition, type TransitionId } from "./transitions";
import type { SceneProps } from "./ui";
import { PopperScene } from "./scenes/PopperScene";
import { WelcomeScene } from "./scenes/WelcomeScene";
import { CakeScene } from "./scenes/CakeScene";
import { CakeScene3D, prefetchCake3D } from "./scenes/CakeScene3D";
import { ClipScene } from "./scenes/ClipScene";
import { BalloonsScene } from "./scenes/BalloonsScene";
import { PolaroidScene } from "./scenes/PolaroidScene";
import { LetterScene } from "./scenes/LetterScene";
import { FinaleScene } from "./scenes/FinaleScene";

/**
 * The birthday player. It receives one gift object and walks through the
 * scenes, moving between them with a transition.
 *
 * To add a scene: write the component, add its id to SCENES, add it to
 * `plan()` (the order and the rules for when it is skipped) and add a line to
 * VIEW and ENTER below.
 */

type SceneId = "popper" | "welcome" | "cake" | "balloons" | "polaroids" | "clip" | "letter" | "finale";

const VIEW: Record<SceneId, (p: SceneProps) => React.ReactNode> = {
  popper: (p) => <PopperScene {...p} />,
  welcome: (p) => <WelcomeScene {...p} />,
  cake: (p) => (CAKE_STYLE === "3d" ? <CakeScene3D {...p} /> : <CakeScene {...p} />),
  balloons: (p) => <BalloonsScene {...p} />,
  polaroids: (p) => <PolaroidScene {...p} />,
  clip: (p) => <ClipScene {...p} />,
  letter: (p) => <LetterScene {...p} />,
  finale: (p) => <FinaleScene {...p} />,
};

/** The transition played when each scene appears. */
const ENTER: Record<SceneId, TransitionId> = {
  popper: "dissolve",
  welcome: "dissolve",
  cake: "iris",
  balloons: "spotlight",
  polaroids: "balloons", // balloons lift the screen away
  clip: "push",
  letter: "iris",
  finale: "spotlight",
};

/** Which scenes this particular gift contains, in order. */
export function plan(gift: Gift, photos: Record<string, string>, has: { clip: boolean }): SceneId[] {
  const hasPhotos = gift.photos.some((p) => photos[p.id]);
  return [
    "popper",
    "welcome",
    "cake",
    ...(gift.reasons.length > 0 ? (["balloons"] as const) : []),
    ...(hasPhotos ? (["polaroids"] as const) : []),
    ...(has.clip ? (["clip"] as const) : []),
    ...(gift.letter.length > 0 ? (["letter"] as const) : []),
    "finale",
  ];
}

export type PlayerProps = {
  gift: Gift;
  photos: Record<string, string>;
  mode?: "preview" | "live";
  replyUrl?: string;
  /** preview only: the "back to editing" button */
  onBack?: () => void;
  /** A box floated over the bottom of the screen (the preview's pay bar). Scenes stay clear of it. */
  footer?: ReactNode;
};

export function Player({ gift, photos, mode = "live", replyUrl, onBack, footer }: PlayerProps) {
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerH, setFooterH] = useState(0);
  useEffect(() => {
    const el = footerRef.current;
    if (!el) return setFooterH(0);
    const ro = new ResizeObserver(() => setFooterH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [footer]);
  const palette = paletteOf(gift.look.palette);
  const font = fontOf(gift.look.font);
  const [clipOk, setClipOk] = useState(false);
  const scenes = useMemo(() => plan(gift, photos, { clip: clipOk }), [gift, photos, clipOk]);
  const musicStarted = useRef(false);

  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [muted, setMutedState] = useState(false);
  const indexRef = useRef(0);
  const busyRef = useRef(false);
  const overlay = useRef<HTMLDivElement>(null);
  const origin = useRef({ x: 50, y: 50 });

  useEffect(() => {
    preload(["popper", "balloonPop", "matchStrike", "cameraShutter", "paperRustle", "penScribble", "cheer", "fireworks"]);
    setMutedState(isMuted());
    return () => {
      stopAll();
      stopMusic();
      resetConfetti();
    };
  }, []);

  // start fetching the 3D cake while the first scenes play, so it is ready in time
  useEffect(() => {
    if (CAKE_STYLE === "3d") prefetchCake3D();
  }, []);

  // only offer the video scene if the video file really exists in public/
  useEffect(() => {
    let alive = true;
    (async () => {
      for (const c of CLIPS.cat) {
        try {
          const r = await fetch(c.src, { method: "HEAD" });
          if (r.ok && !(r.headers.get("content-type") ?? "").includes("text/html")) {
            if (alive) setClipOk(true);
            return;
          }
        } catch {
          /* try the next source */
        }
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  const go = useCallback(
    (to: number) => {
      const el = overlay.current;
      if (busyRef.current || !el || to < 0 || to >= scenes.length) return;
      busyRef.current = true;
      setBusy(true);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      void playTransition(
        ENTER[scenes[to]],
        el,
        { origin: origin.current, accent: palette.main, colors: palette.confetti },
        () => {
          resetConfetti();
          indexRef.current = to;
          setIndex(to);
        },
        reduced,
      ).finally(() => {
        busyRef.current = false;
        setBusy(false);
      });
    },
    [scenes, palette.main, palette.confetti],
  );

  const next = useCallback(() => go(indexRef.current + 1), [go]);
  const replay = useCallback(() => {
    origin.current = { x: 50, y: 50 };
    go(0);
  }, [go]);

  const current = scenes[Math.min(index, scenes.length - 1)];
  const sceneProps: SceneProps = { gift, photos, palette, next, replay, replyUrl, mode };

  const vars = {
    "--p-bg": palette.bg,
    "--p-main": palette.main,
    "--p-on-main": palette.onMain,
    "--p-alt": palette.alt,
    "--p-pop": palette.pop,
    "--p-font": font.css,
  } as CSSProperties;

  return (
    <div
      style={vars}
      onPointerDownCapture={(e) => {
        // browsers only allow sound after a tap, so the music starts on the first one
        if (!musicStarted.current) {
          musicStarted.current = true;
          startMusic(gift.look.song);
        }
        const r = e.currentTarget.getBoundingClientRect();
        origin.current = {
          x: Math.round(((e.clientX - r.left) / r.width) * 100),
          y: Math.round(((e.clientY - r.top) / r.height) * 100),
        };
      }}
      className={`relative isolate mx-auto w-full max-w-[460px] touch-manipulation overflow-hidden bg-(--p-bg) text-ink sm:my-4 sm:h-[min(880px,calc(100dvh-2rem))] ${mode === "preview" ? "h-full" : "h-dvh"} sm:rounded-[2.5rem] sm:border-[3px] sm:border-ink sm:shadow-pop-lg`}
    >
      {/* top bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-40 flex items-center gap-3 px-4 pt-4">
        {mode === "preview" && onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="pointer-events-auto rounded-full border-[3px] border-ink bg-white px-3 py-1 font-display text-sm font-bold shadow-pop-sm"
          >
            ← Edit
          </button>
        ) : null}
        <div className="flex flex-1 items-center gap-1.5" aria-label={`Scene ${index + 1} of ${scenes.length}`}>
          {scenes.map((s, i) => (
            <span
              key={s}
              className={`h-2 flex-1 rounded-full border-2 border-ink transition-colors duration-300 ${
                i <= index ? "bg-(--p-main)" : "bg-white/70"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          aria-label={muted ? "Turn sound on" : "Turn sound off"}
          onClick={() => {
            setMuted(!muted);
            setMutedState(!muted);
          }}
          className="pointer-events-auto grid size-9 place-items-center rounded-full border-[3px] border-ink bg-white text-base shadow-pop-sm"
        >
          {muted ? "🔇" : "🔊"}
        </button>
      </div>

      {/* the scene */}
      <div key={`${current}`} className="absolute inset-x-0 top-0" style={{ bottom: footerH }}>
        {VIEW[current](sceneProps)}
      </div>

      {/* floating footer (preview pay bar): just the box, nothing around it */}
      {footer ? (
        <div ref={footerRef} className="pointer-events-auto absolute inset-x-0 bottom-0 z-[45] px-3 pt-2 pb-3">
          {footer}
        </div>
      ) : null}

      {/* transition panel + a shield so taps can't land mid-transition */}
      <div ref={overlay} className="pointer-events-none absolute inset-0 z-50" style={{ visibility: "hidden" }} />
      {busy ? <div className="absolute inset-0 z-[55]" /> : null}
    </div>
  );
}