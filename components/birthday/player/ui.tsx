"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import type { Gift } from "@/lib/birthday/gift";
import { PALETTES } from "@/lib/birthday/gift";

export type Palette = (typeof PALETTES)[number];

/** What every scene receives from the player. */
export type SceneProps = {
  gift: Gift;
  /** photo id -> image URL */
  photos: Record<string, string>;
  palette: Palette;
  /** go to the next scene */
  next: () => void;
  /** start the whole gift again */
  replay: () => void;
  /** set when the receiver can reply to the sender (the "say thanks" button) */
  replyUrl?: string;
  mode: "preview" | "live";
};

/** Apply the chosen headline font. */
export const HEAD = "[font-family:var(--p-font)]";

/** The big pill button at the bottom of a scene. It bounces in when it appears. */
export function NextButton({
  onClick,
  children,
  delay = 0,
}: {
  onClick: () => void;
  children: ReactNode;
  delay?: number;
}) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ y: 40, opacity: 0, scale: 0.8 }}
      animate={{ y: 0, opacity: 1, scale: 1 }}
      transition={{ type: "spring", stiffness: 380, damping: 18, delay }}
      className="btn bg-(--p-main) text-(--p-on-main)"
    >
      {children}
    </motion.button>
  );
}

/** A small handwritten hint, e.g. "Pull the string!". */
export function Hint({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <motion.p
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className={`font-hand text-3xl leading-none text-ink/80 ${className}`}
    >
      <span className="inline-block animate-bob">{children}</span>
    </motion.p>
  );
}
