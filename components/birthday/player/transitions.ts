// import { animate } from "framer-motion";

// /**
//  * Scene transitions. Each one is a panel that covers the screen, then uncovers
//  * the next scene, like slide transitions in a presentation. The player swaps
//  * the scene while the screen is fully covered, so nobody sees the swap.
//  *
//  * A transition is just two functions that draw one frame: `cover` (p goes 0→1)
//  * and `uncover` (p goes 0→1). Add a new one by adding an entry here.
//  */

// export type TransitionId = "dissolve" | "iris" | "push" | "spotlight";

// type Origin = { x: number; y: number }; // percent of screen
// type Draw = (el: HTMLDivElement, p: number, o: Origin, accent: string) => void;

// type Def = { coverMs: number; uncoverMs: number; ease: "easeIn" | "easeOut" | "easeInOut"; cover: Draw; uncover: Draw; reset: (el: HTMLDivElement) => void };

// const DARK = "#1c0b3a";

// const reset = (el: HTMLDivElement) => {
//   el.style.opacity = "0";
//   el.style.clipPath = "";
//   el.style.transform = "";
//   el.style.background = "";
//   el.style.borderLeft = "";
//   el.style.visibility = "hidden";
// };

// const show = (el: HTMLDivElement) => {
//   el.style.visibility = "visible";
// };

// export const TRANSITIONS: Record<TransitionId, Def> = {
//   /** Fade through black. The simplest, calmest one. */
//   dissolve: {
//     coverMs: 350,
//     uncoverMs: 450,
//     ease: "easeInOut",
//     reset,
//     cover: (el, p) => {
//       show(el);
//       el.style.background = DARK;
//       el.style.opacity = String(p);
//     },
//     uncover: (el, p) => {
//       el.style.opacity = String(1 - p);
//     },
//   },

//   /** A coloured circle grows from where you tapped, then shrinks away. */
//   iris: {
//     coverMs: 480,
//     uncoverMs: 520,
//     ease: "easeInOut",
//     reset,
//     cover: (el, p, o, accent) => {
//       show(el);
//       el.style.opacity = "1";
//       el.style.background = accent;
//       el.style.clipPath = `circle(${p * 150}% at ${o.x}% ${o.y}%)`;
//     },
//     uncover: (el, p, o) => {
//       el.style.clipPath = `circle(${(1 - p) * 150}% at ${o.x}% ${o.y}%)`;
//     },
//   },

//   /** A bold panel sweeps across the screen, like a page being pushed away. */
//   push: {
//     coverMs: 420,
//     uncoverMs: 420,
//     ease: "easeInOut",
//     reset,
//     cover: (el, p, _o, accent) => {
//       show(el);
//       el.style.opacity = "1";
//       el.style.background = accent;
//       el.style.borderLeft = `6px solid ${DARK}`;
//       el.style.transform = `translateX(${(1 - p) * 100}%)`;
//     },
//     uncover: (el, p) => {
//       el.style.transform = `translateX(${-p * 105}%)`;
//     },
//   },

//   /** Lights go out, then a spotlight opens up on the next scene. */
//   spotlight: {
//     coverMs: 520,
//     uncoverMs: 760,
//     ease: "easeInOut",
//     reset,
//     cover: (el, p, o) => {
//       show(el);
//       el.style.opacity = "1";
//       const r = (1 - p) * 110;
//       el.style.background = `radial-gradient(circle at ${o.x}% ${o.y}%, transparent ${r}%, ${DARK} ${r + 4}%)`;
//     },
//     uncover: (el, p, o) => {
//       const r = p * 120;
//       el.style.background = `radial-gradient(circle at ${o.x}% ${o.y}%, transparent ${r}%, ${DARK} ${r + 8}%)`;
//     },
//   },
// };

// function run(ms: number, ease: Def["ease"], onFrame: (p: number) => void) {
//   return new Promise<void>((resolve) => {
//     animate(0, 1, { duration: ms / 1000, ease, onUpdate: onFrame, onComplete: resolve });
//   });
// }

// export async function playTransition(
//   id: TransitionId,
//   el: HTMLDivElement,
//   origin: Origin,
//   accent: string,
//   swap: () => void,
//   reduced: boolean,
// ) {
//   const t = TRANSITIONS[reduced ? "dissolve" : id];
//   const scale = reduced ? 0.4 : 1;
//   t.reset(el);
//   await run(t.coverMs * scale, t.ease, (p) => t.cover(el, p, origin, accent));
//   swap();
//   // give React a moment to mount the next scene before revealing it
//   await new Promise((r) => setTimeout(r, 60));
//   await run(t.uncoverMs * scale, t.ease, (p) => t.uncover(el, p, origin, accent));
//   t.reset(el);
// }





import { animate } from "framer-motion";

/**
 * Scene transitions. Each one is a panel that covers the screen, then uncovers
 * the next scene, like slide transitions in a presentation. The player swaps
 * the scene while the screen is fully covered, so nobody sees the swap.
 *
 * A transition is just a few functions that draw one frame: `cover` (p goes
 * 0→1) and `uncover` (p goes 0→1). Add a new one by adding an entry here.
 */

export type TransitionId = "dissolve" | "iris" | "push" | "spotlight" | "balloons";

type Origin = { x: number; y: number }; // percent of screen
export type TransitionCtx = { origin: Origin; accent: string; colors: readonly string[] };

type Draw = (el: HTMLDivElement, p: number, ctx: TransitionCtx) => void;

type Def = {
  coverMs: number;
  uncoverMs: number;
  ease: "easeIn" | "easeOut" | "easeInOut";
  /** build any extra elements the transition needs (optional) */
  setup?: (el: HTMLDivElement, ctx: TransitionCtx) => void;
  cover: Draw;
  uncover: Draw;
};

const DARK = "#1c0b3a";

const reset = (el: HTMLDivElement) => {
  el.style.opacity = "0";
  el.style.clipPath = "";
  el.style.transform = "";
  el.style.background = "";
  el.style.borderLeft = "";
  el.style.visibility = "hidden";
  el.replaceChildren();
};

const show = (el: HTMLDivElement) => {
  el.style.visibility = "visible";
};

/* ---------------------------- balloons ------------------------------------ */

type Balloon = { node: HTMLElement; dy: number; speed: number };
const stage = new WeakMap<HTMLDivElement, { panel: HTMLElement; balloons: Balloon[]; h: number }>();

const balloonSvg = (color: string, w: number) =>
  `<svg viewBox="0 0 90 140" width="${w}" height="${Math.round(w * 1.55)}" aria-hidden="true">` +
  `<path d="M45 118 C41 126 49 128 45 138" fill="none" stroke="#2b1055" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M45 6 C80 6 88 40 80 66 C72 92 56 106 45 112 C34 106 18 92 10 66 C2 40 10 6 45 6Z" fill="${color}" stroke="#2b1055" stroke-width="4" stroke-linejoin="round"/>` +
  `<path d="M38 112 L45 122 L52 112Z" fill="${color}" stroke="#2b1055" stroke-width="4" stroke-linejoin="round"/>` +
  `<ellipse cx="29" cy="34" rx="8" ry="14" fill="#fff" opacity=".55" transform="rotate(18 29 34)"/></svg>`;

function setupBalloons(el: HTMLDivElement, ctx: TransitionCtx) {
  const h = el.clientHeight || 800;
  const panel = document.createElement("div");
  panel.style.cssText = `position:absolute;left:0;right:0;top:0;height:${h * 1.4}px;background:${ctx.accent};will-change:transform;`;
  // scalloped top edge, like the bottom of a cloud
  const edge = document.createElement("div");
  edge.style.cssText =
    `position:absolute;left:0;right:0;bottom:100%;height:22px;` +
    `background:radial-gradient(circle at 14px 22px, ${ctx.accent} 14px, transparent 14.5px) repeat-x;background-size:28px 22px;`;
  panel.appendChild(edge);
  el.appendChild(panel);

  const balloons: Balloon[] = [];
  const count = 34;
  for (let i = 0; i < count; i++) {
    const w = 70 + Math.random() * 80;
    const node = document.createElement("div");
    const color = ctx.colors[i % ctx.colors.length];
    node.innerHTML = balloonSvg(color, w);
    const x = -6 + Math.random() * 106;
    node.style.cssText = `position:absolute;left:${x}%;top:0;margin-left:${-w / 2}px;will-change:transform;`;
    node.dataset.rot = String(Math.round((Math.random() - 0.5) * 26));
    el.appendChild(node);
    balloons.push({ node, dy: (-0.18 + Math.random() * 1.06) * h, speed: 0.9 + Math.random() * 0.24 });
  }
  stage.set(el, { panel, balloons, h });
}

function drawBalloons(el: HTMLDivElement, yTop: number) {
  const s = stage.get(el);
  if (!s) return;
  s.panel.style.transform = `translateY(${yTop}px)`;
  for (const b of s.balloons) {
    b.node.style.transform = `translateY(${yTop * b.speed + b.dy}px) rotate(${b.node.dataset.rot}deg)`;
  }
}

/* ---------------------------- the set ------------------------------------- */

export const TRANSITIONS: Record<TransitionId, Def> = {
  /** Fade through black. The simplest, calmest one. */
  dissolve: {
    coverMs: 350,
    uncoverMs: 450,
    ease: "easeInOut",
    cover: (el, p) => {
      show(el);
      el.style.background = DARK;
      el.style.opacity = String(p);
    },
    uncover: (el, p) => {
      el.style.opacity = String(1 - p);
    },
  },

  /** A coloured circle grows from where you tapped, then shrinks away. */
  iris: {
    coverMs: 480,
    uncoverMs: 520,
    ease: "easeInOut",
    cover: (el, p, { origin: o, accent }) => {
      show(el);
      el.style.opacity = "1";
      el.style.background = accent;
      el.style.clipPath = `circle(${p * 150}% at ${o.x}% ${o.y}%)`;
    },
    uncover: (el, p, { origin: o }) => {
      el.style.clipPath = `circle(${(1 - p) * 150}% at ${o.x}% ${o.y}%)`;
    },
  },

  /** A bold panel sweeps across the screen, like a page being pushed away. */
  push: {
    coverMs: 420,
    uncoverMs: 420,
    ease: "easeInOut",
    cover: (el, p, { accent }) => {
      show(el);
      el.style.opacity = "1";
      el.style.background = accent;
      el.style.borderLeft = `6px solid ${DARK}`;
      el.style.transform = `translateX(${(1 - p) * 100}%)`;
    },
    uncover: (el, p) => {
      el.style.transform = `translateX(${-p * 105}%)`;
    },
  },

  /** Lights go out, then a spotlight opens up on the next scene. */
  spotlight: {
    coverMs: 520,
    uncoverMs: 760,
    ease: "easeInOut",
    cover: (el, p, { origin: o }) => {
      show(el);
      el.style.opacity = "1";
      const r = (1 - p) * 110;
      el.style.background = `radial-gradient(circle at ${o.x}% ${o.y}%, transparent ${r}%, ${DARK} ${r + 4}%)`;
    },
    uncover: (el, p, { origin: o }) => {
      const r = p * 120;
      el.style.background = `radial-gradient(circle at ${o.x}% ${o.y}%, transparent ${r}%, ${DARK} ${r + 8}%)`;
    },
  },

  /** A crowd of balloons fills the screen from the bottom and lifts it away off the top. */
  balloons: {
    coverMs: 950,
    uncoverMs: 1000,
    ease: "easeInOut",
    setup: (el, ctx) => {
      show(el);
      el.style.opacity = "1";
      setupBalloons(el, ctx);
      drawBalloons(el, (el.clientHeight || 800) * 1.4);
    },
    cover: (el, p) => {
      const h = stage.get(el)?.h ?? 800;
      drawBalloons(el, (1 - p) * h * 1.4);
    },
    uncover: (el, p) => {
      const h = stage.get(el)?.h ?? 800;
      drawBalloons(el, -p * h * 1.4);
    },
  },
};

function run(ms: number, ease: Def["ease"], onFrame: (p: number) => void) {
  return new Promise<void>((resolve) => {
    animate(0, 1, { duration: ms / 1000, ease, onUpdate: onFrame, onComplete: resolve });
  });
}

export async function playTransition(
  id: TransitionId,
  el: HTMLDivElement,
  ctx: TransitionCtx,
  swap: () => void,
  reduced: boolean,
) {
  const t = TRANSITIONS[reduced ? "dissolve" : id];
  const scale = reduced ? 0.4 : 1;
  reset(el);
  t.setup?.(el, ctx);
  await run(t.coverMs * scale, t.ease, (p) => t.cover(el, p, ctx));
  swap();
  // give React a moment to mount the next scene before revealing it
  await new Promise((r) => setTimeout(r, 60));
  await run(t.uncoverMs * scale, t.ease, (p) => t.uncover(el, p, ctx));
  reset(el);
}