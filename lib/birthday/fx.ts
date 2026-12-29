// "use client";

// import confetti from "canvas-confetti";

// /** Confetti and fireworks. All of them respect "reduce motion". */

// const common = { disableForReducedMotion: true, zIndex: 80 } as const;

// /** A burst from a point (x, y are 0–1 of the screen). */
// export function burst(colors: readonly string[], x = 0.5, y = 0.6, power = 1) {
//   void confetti({
//     ...common,
//     particleCount: Math.round(90 * power),
//     spread: 80,
//     startVelocity: 42,
//     origin: { x, y },
//     colors: [...colors],
//     ticks: 220,
//   });
//   void confetti({
//     ...common,
//     particleCount: Math.round(30 * power),
//     spread: 110,
//     startVelocity: 26,
//     scalar: 1.3,
//     shapes: ["circle"],
//     origin: { x, y },
//     colors: [...colors],
//   });
// }

// /** Confetti raining from both top corners for a few seconds. */
// export function rain(colors: readonly string[], ms = 2500) {
//   const end = Date.now() + ms;
//   const tick = () => {
//     void confetti({ ...common, particleCount: 3, angle: 60, spread: 70, origin: { x: 0, y: 0.1 }, colors: [...colors] });
//     void confetti({ ...common, particleCount: 3, angle: 120, spread: 70, origin: { x: 1, y: 0.1 }, colors: [...colors] });
//     if (Date.now() < end) requestAnimationFrame(tick);
//   };
//   tick();
// }

// /** Firework-style bursts at random places. Returns a stop function. */
// export function fireworks(colors: readonly string[], ms = 6000) {
//   const end = Date.now() + ms;
//   const id = window.setInterval(() => {
//     if (Date.now() > end) return window.clearInterval(id);
//     const x = 0.15 + Math.random() * 0.7;
//     const y = 0.15 + Math.random() * 0.35;
//     void confetti({
//       ...common,
//       particleCount: 55,
//       spread: 360,
//       startVelocity: 28,
//       gravity: 0.7,
//       ticks: 70,
//       scalar: 0.9,
//       origin: { x, y },
//       colors: [...colors],
//       shapes: ["circle"],
//     });
//   }, 420);
//   return () => window.clearInterval(id);
// }

// export function resetConfetti() {
//   confetti.reset();
// }






"use client";

import confetti from "canvas-confetti";

/** Confetti and fireworks. All of them respect "reduce motion". */

const common = { disableForReducedMotion: true, zIndex: 80 } as const;

/** A burst from a point (x, y are 0–1 of the screen). */
export function burst(colors: readonly string[], x = 0.5, y = 0.6, power = 1) {
  void confetti({
    ...common,
    particleCount: Math.round(90 * power),
    spread: 80,
    startVelocity: 42,
    origin: { x, y },
    colors: [...colors],
    ticks: 220,
  });
  void confetti({
    ...common,
    particleCount: Math.round(30 * power),
    spread: 110,
    startVelocity: 26,
    scalar: 1.3,
    shapes: ["circle"],
    origin: { x, y },
    colors: [...colors],
  });
}

/** Confetti raining from both top corners for a few seconds. */
export function rain(colors: readonly string[], ms = 2500) {
  const end = Date.now() + ms;
  const tick = () => {
    void confetti({ ...common, particleCount: 3, angle: 60, spread: 70, origin: { x: 0, y: 0.1 }, colors: [...colors] });
    void confetti({ ...common, particleCount: 3, angle: 120, spread: 70, origin: { x: 1, y: 0.1 }, colors: [...colors] });
    if (Date.now() < end) requestAnimationFrame(tick);
  };
  tick();
}

/** Firework-style bursts at random places. Returns a stop function. */
export function fireworks(colors: readonly string[], ms = 6000) {
  const end = Date.now() + ms;
  const id = window.setInterval(() => {
    if (Date.now() > end) return window.clearInterval(id);
    const x = 0.15 + Math.random() * 0.7;
    const y = 0.15 + Math.random() * 0.35;
    void confetti({
      ...common,
      particleCount: 45,
      spread: 360,
      startVelocity: 28,
      gravity: 0.7,
      ticks: 70,
      scalar: 0.9,
      origin: { x, y },
      colors: [...colors],
      shapes: ["circle"],
    });
  }, 800);
  return () => window.clearInterval(id);
}

export function resetConfetti() {
  confetti.reset();
}