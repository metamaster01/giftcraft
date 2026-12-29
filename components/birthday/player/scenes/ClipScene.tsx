"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { CLIPS } from "@/lib/birthday/assets";
import { duck } from "@/lib/birthday/music";
import { HEAD, NextButton, type SceneProps } from "../ui";

type State = "ready" | "playing" | "ended";

/**
 * Moment 6: a special guest (the cat video) wishes them happy birthday.
 * It starts when they tap play, because browsers only allow sound after a tap.
 * The background music turns down while the video plays.
 */
export function ClipScene({ gift, next }: SceneProps) {
  const video = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<State>("ready");

  // always bring the music back if we leave this scene
  useEffect(() => () => duck(false), []);

  const start = async () => {
    const v = video.current;
    if (!v) return;
    duck(true);
    try {
      v.currentTime = 0;
      await v.play();
      setState("playing");
    } catch {
      // some phones refuse sound here; play without it rather than not at all
      try {
        v.muted = true;
        await v.play();
        setState("playing");
      } catch {
        duck(false);
        next();
      }
    }
  };

  const finish = () => {
    duck(false);
    setState("ended");
  };

  return (
    <div className="dots absolute inset-0 flex flex-col items-center px-5 pt-20 pb-6 text-center">
      <h2 className={`${HEAD} text-4xl font-extrabold`}>
        A special <span className="marker">guest</span>
      </h2>
      <p className="mt-1 text-sm font-bold text-ink-soft">has a message for {gift.star.name}</p>

      <div className="mt-3 flex min-h-0 w-full flex-1 items-center justify-center">
        <motion.div
          initial={{ scale: 0.7, rotate: -4, opacity: 0, y: 40 }}
          animate={{ scale: 1, rotate: -1, opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 180, damping: 14 }}
          className="relative aspect-[9/16] max-h-full max-w-full min-h-0 overflow-hidden rounded-3xl border-[3px] border-ink bg-ink shadow-pop"
          style={{ height: "100%" }}
        >
          <video
            ref={video}
            playsInline
            preload="metadata"
            onEnded={finish}
            className="absolute inset-0 size-full object-cover"
          >
            {CLIPS.cat.map((c, i) => (
              // if the last source also fails, skip this scene instead of showing a dead player
              <source key={c.src} src={`${c.src}#t=0.1`} type={c.type} onError={i === CLIPS.cat.length - 1 ? next : undefined} />
            ))}
          </video>

          {state === "ready" ? (
            <button
              type="button"
              onClick={start}
              aria-label="Play the video"
              className="absolute inset-0 grid place-items-center bg-ink/35"
            >
              <motion.span
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="grid size-20 place-items-center rounded-full border-[4px] border-ink bg-(--p-main) pl-1 text-4xl text-(--p-on-main) shadow-pop"
              >
                ▶
              </motion.span>
            </button>
          ) : null}
        </motion.div>
      </div>

      <div className="flex min-h-24 w-full flex-col items-center justify-end gap-2">
        {state === "ready" ? <p className="font-hand text-3xl text-ink/80">Tap play, and turn your sound on!</p> : null}
        {state === "playing" ? (
          <button
            type="button"
            onClick={() => {
              video.current?.pause();
              finish();
            }}
            className="font-display text-base font-bold underline decoration-2 underline-offset-4"
          >
            Skip
          </button>
        ) : null}
        {state === "ended" ? (
          <>
            <button type="button" onClick={start} className="font-display text-base font-bold underline decoration-2 underline-offset-4">
              Watch again ↺
            </button>
            <NextButton onClick={next}>Next ➜</NextButton>
          </>
        ) : null}
      </div>
    </div>
  );
}
