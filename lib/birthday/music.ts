"use client";

import { Howl } from "howler";
import { TRACKS } from "./assets";

/**
 * Background music. One track plays on a loop for the whole gift. It starts on
 * the first tap (browsers don't allow sound before that), fades in, and can be
 * ducked (turned down) while a video plays. A missing file is ignored.
 */

const BASE = 0.4;
let howl: Howl | null = null;
let current: string | null = null;

const trackOf = (id: string | null) => TRACKS.find((t) => t.id === id) ?? TRACKS[0];

export function startMusic(id: string | null) {
  const track = trackOf(id);
  if (howl && current === track.src) {
    if (!howl.playing()) howl.play();
    return;
  }
  stopMusic();
  current = track.src;
  howl = new Howl({
    src: [track.src],
    loop: true,
    volume: 0,
    html5: true, // streams the file, so a long song doesn't have to download first
    onloaderror: () => {
      howl = null;
    },
  });
  howl.play();
  howl.fade(0, BASE, 1500);
}

/** Turn the music down (true) or back up (false). */
export function duck(on: boolean) {
  howl?.fade(howl.volume(), on ? 0.04 : BASE, on ? 400 : 900);
}

export function stopMusic() {
  if (howl) {
    howl.stop();
    howl.unload();
  }
  howl = null;
  current = null;
}

/* a tiny player for the "Music" picker in the wizard */
let preview: Howl | null = null;
export function togglePreview(id: string, onEnd: () => void): boolean {
  if (preview) {
    preview.stop();
    preview.unload();
    preview = null;
    onEnd();
    return false;
  }
  preview = new Howl({
    src: [trackOf(id).src],
    html5: true,
    volume: 0.6,
    onend: () => {
      preview = null;
      onEnd();
    },
    onloaderror: () => {
      preview = null;
      onEnd();
    },
  });
  preview.play();
  return true;
}

export function stopPreview() {
  if (preview) {
    preview.stop();
    preview.unload();
    preview = null;
  }
}
