"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SCENE_POSE } from "@/lib/birthday/assets";
import { fireworks } from "@/lib/birthday/fx";
import { play } from "@/lib/birthday/sfx";
import { Mascot } from "../../Mascot";
import { useLater } from "../hooks";
import { HEAD, type SceneProps } from "../ui";

const sizeFor = (len: number) => (len <= 6 ? "text-[5.5rem]" : len <= 10 ? "text-7xl" : len <= 14 ? "text-6xl" : "text-5xl");

/** Moment 9: fireworks, the name in LED dots, then the hamster falls asleep. */
export function FinaleScene({ gift, palette, replay, replyUrl, mode }: SceneProps) {
  const [sleepy, setSleepy] = useState(false);
  const later = useLater();

  useEffect(() => {
    play("fireworks", { volume: 0.35 });
    const stop = fireworks(palette.confetti, 6000);
    later(() => setSleepy(true), 8000);
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const thanks = encodeURIComponent(`Thank you so much for the birthday gift, ${gift.from.name}! I loved every bit of it 🎂💖`);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden bg-[#1c0b3a] px-5 pt-20 pb-7 text-center">
      <motion.p
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`${HEAD} text-2xl font-extrabold tracking-[0.2em] text-white/90 uppercase`}
      >
        Happy Birthday
      </motion.p>

      <div>
        <motion.h1
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 12, delay: 0.5 }}
          className={`font-extrabold leading-[0.92] break-words ${sizeFor(gift.star.name.length)}`}
          style={{
            fontFamily: "var(--font-display)",
            backgroundImage: `radial-gradient(circle, ${palette.main} 0 2.5px, transparent 3.1px)`,
            backgroundSize: "7px 7px",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: `drop-shadow(0 0 8px ${palette.main})`,
          }}
        >
          {gift.star.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mt-3 font-hand text-4xl text-(--p-alt)"
        >
          {gift.star.age} and fabulous ✨
        </motion.p>
      </div>

      <div className="relative h-52 w-full">
        <motion.div
          key={sleepy ? "z" : "c"}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 180, damping: 13 }}
          className="absolute inset-x-0 bottom-0 mx-auto w-44"
        >
          <Mascot pose={sleepy ? SCENE_POSE.replay : SCENE_POSE.finale} className="w-full" />
        </motion.div>
        {sleepy ? (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute top-2 right-6 font-hand text-3xl text-white/80"
          >
            zzz…
          </motion.p>
        ) : null}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5 }}
        className="flex w-full flex-col items-center gap-3"
      >
        {replyUrl || mode === "live" ? (
          <a
            href={replyUrl ?? `https://wa.me/?text=${thanks}`}
            target="_blank"
            rel="noreferrer"
            className="btn w-full max-w-xs bg-(--p-main) text-(--p-on-main)"
          >
            Say thanks to {gift.from.name} 💌
          </a>
        ) : (
          <p className="max-w-xs rounded-2xl border-2 border-dashed border-white/50 px-4 py-2 text-sm font-bold text-white/80">
            Preview only: when {gift.star.name} opens the real link, a “Say thanks to {gift.from.name}” button appears here.
          </p>
        )}
        <button type="button" onClick={replay} className="btn btn-sm bg-white text-ink">
          Watch again ↺
        </button>
      </motion.div>
    </div>
  );
}
