"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SCENE_POSE } from "@/lib/birthday/assets";
import { play } from "@/lib/birthday/sfx";
import { Mascot } from "../../Mascot";
import { useLater } from "../hooks";
import { HEAD, Hint, NextButton, type SceneProps } from "../ui";

type Stage = "closed" | "opening" | "paper";

/** Moment 7: a sealed envelope opens and the letter writes itself. */
export function LetterScene({ gift, next }: SceneProps) {
  const [stage, setStage] = useState<Stage>("closed");
  const [shown, setShown] = useState(0);
  const [signed, setSigned] = useState(false);
  const later = useLater();
  const scroller = useRef<HTMLDivElement>(null);
  const scribble = useRef<{ fadeOut: (ms?: number) => void } | null>(null);
  const text = gift.letter;
  const finished = shown >= text.length;

  const open = () => {
    if (stage !== "closed") return;
    setStage("opening");
    play("paperRustle", { volume: 0.6 });
    later(() => setStage("paper"), 900);
  };

  // handwriting effect: reveal a few characters at a time
  useEffect(() => {
    if (stage !== "paper") return;
    scribble.current = play("penScribble", { volume: 0.18, loop: true });
    const id = window.setInterval(() => {
      setShown((n) => {
        if (n >= text.length) {
          window.clearInterval(id);
          return n;
        }
        return Math.min(text.length, n + 2);
      });
    }, 34);
    return () => {
      window.clearInterval(id);
      scribble.current?.fadeOut(100);
    };
  }, [stage, text.length]);

  useEffect(() => {
    if (finished && stage === "paper") {
      scribble.current?.fadeOut(300);
      later(() => setSigned(true), 250);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, stage]);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown, signed]);

  return (
    <div className="dots absolute inset-0 flex flex-col items-center px-5 pt-20 pb-6 text-center">
      <h2 className={`${HEAD} text-4xl font-extrabold`}>
        {stage === "paper" ? (
          <>
            A few words for <span className="marker">{gift.star.name}</span>
          </>
        ) : (
          <>
            You&apos;ve got <span className="marker">mail</span>
          </>
        )}
      </h2>

      <div className="relative mt-4 flex w-full flex-1 items-center justify-center">
        {/* envelope */}
        <AnimatePresence>
          {stage !== "paper" ? (
            <motion.button
              key="env"
              type="button"
              aria-label="Open the envelope"
              onClick={open}
              initial={{ y: 80, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 160, opacity: 0, transition: { duration: 0.35 } }}
              transition={{ type: "spring", stiffness: 220, damping: 15 }}
              className="relative block h-48 w-[17.5rem] [perspective:900px]"
            >
              <motion.div
                animate={stage === "closed" ? { rotate: [-1.5, 1.5, -1.5] } : { rotate: 0 }}
                transition={{ duration: 2.2, repeat: Infinity }}
                className="absolute inset-0"
              >
                {/* back + front */}
                <div className="absolute inset-0 rounded-2xl border-[4px] border-ink bg-(--p-alt) shadow-pop" />
                <div
                  className="absolute inset-0 rounded-2xl border-[4px] border-ink bg-(--p-main)"
                  style={{ clipPath: "polygon(0 100%, 0 28%, 50% 62%, 100% 28%, 100% 100%)" }}
                />
                {/* the little paper peeking out */}
                <motion.div
                  animate={stage === "opening" ? { y: -70 } : { y: 0 }}
                  transition={{ delay: 0.35, duration: 0.4 }}
                  className="absolute inset-x-5 top-3 h-32 rounded-md border-[3px] border-ink bg-[#fffdf6]"
                />
                <div
                  className="absolute inset-0 rounded-2xl border-[4px] border-ink bg-(--p-main)"
                  style={{ clipPath: "polygon(0 100%, 0 30%, 50% 66%, 100% 30%, 100% 100%)" }}
                />
                {/* flap */}
                <motion.div
                  animate={{ rotateX: stage === "closed" ? 0 : 180 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  style={{ transformOrigin: "50% 0%", zIndex: stage === "closed" ? 3 : 0 }}
                  className="absolute inset-x-0 top-0 h-[62%] [backface-visibility:visible]"
                >
                  <div
                    className="size-full border-[4px] border-ink bg-(--p-alt)"
                    style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)", borderRadius: "1rem 1rem 0 0" }}
                  />
                </motion.div>
                {/* wax seal */}
                <motion.div
                  animate={stage === "closed" ? { scale: 1, rotate: 0 } : { scale: 0, rotate: 120 }}
                  transition={{ duration: 0.25 }}
                  className="absolute top-[48%] left-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-[4px] border-ink bg-pink text-2xl text-white shadow-pop-sm"
                >
                  ♥
                </motion.div>
              </motion.div>
            </motion.button>
          ) : null}
        </AnimatePresence>

        {/* the letter */}
        {stage === "paper" ? (
          <motion.div
            initial={{ scale: 0.3, y: 140, rotate: -6, opacity: 0 }}
            animate={{ scale: 1, y: 0, rotate: -1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 15 }}
            className="relative flex h-full max-h-[26rem] w-full flex-col rounded-lg border-[3px] border-ink bg-[#fffdf6] shadow-pop"
          >
            <div
              ref={scroller}
              onClick={() => setShown(text.length)}
              className="min-h-0 flex-1 overflow-y-auto px-5 pt-4 pb-3 text-left"
              style={{ backgroundImage: "repeating-linear-gradient(transparent 0 31px, #cfe3f7 31px 32px)", backgroundAttachment: "local" }}
            >
              <p className="font-hand text-[1.65rem] leading-8 whitespace-pre-wrap text-ink">
                {text.slice(0, shown)}
                {!finished ? <span className="ml-0.5 inline-block h-6 w-[3px] translate-y-1 animate-pulse bg-ink" /> : null}
              </p>
              {signed ? (
                <motion.p initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="mt-3 text-right font-hand text-3xl text-(--p-main)">
                  with love, {gift.from.name} ♥
                </motion.p>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </div>

      <div className="relative flex min-h-24 w-full items-end justify-center pl-24">
        {stage === "closed" ? <Hint>Tap the envelope</Hint> : null}
        {stage === "paper" && !finished ? <p className="font-hand text-2xl text-ink/60">tap the letter to skip ahead</p> : null}
        {signed ? <NextButton onClick={next}>One more thing ➜</NextButton> : null}
        <div className="pointer-events-none absolute -bottom-2 left-0 w-24 opacity-90">
          <Mascot pose={SCENE_POSE.letter} className="w-full" />
        </div>
      </div>
    </div>
  );
}
