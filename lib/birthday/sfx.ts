"use client";

import { Howl, Howler } from "howler";
import { SFX, type SfxKey } from "./assets";

/**
 * Sound effects. A missing or broken file is silently ignored, so the gift
 * never breaks because a sound isn't there yet.
 */

const cache = new Map<SfxKey, Howl | null>();
let muted = false;

function load(key: SfxKey): Howl | null {
  if (cache.has(key)) return cache.get(key) ?? null;
  const howl = new Howl({
    src: [SFX[key]],
    preload: true,
    onloaderror: () => cache.set(key, null),
    onplayerror: () => {
      /* autoplay was blocked; the next tap unlocks audio */
    },
  });
  cache.set(key, howl);
  return howl;
}

export function preload(keys: SfxKey[]) {
  keys.forEach(load);
}

export function play(key: SfxKey, opts: { volume?: number; rate?: number; loop?: boolean } = {}) {
  const h = load(key);
  if (!h) return null;
  const id = h.play();
  h.volume(opts.volume ?? 0.8, id);
  if (opts.rate) h.rate(opts.rate, id);
  if (opts.loop) h.loop(true, id);
  return { stop: () => h.stop(id), fadeOut: (ms = 300) => { h.fade(h.volume(id) as number, 0, ms, id); setTimeout(() => h.stop(id), ms); } };
}

export function setMuted(m: boolean) {
  muted = m;
  Howler.mute(m);
}

export const isMuted = () => muted;

export function stopAll() {
  cache.forEach((h) => h?.stop());
}
