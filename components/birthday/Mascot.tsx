"use client";

import { useState } from "react";
import { MASCOT, type Pose } from "@/lib/birthday/assets";

/**
 * The hamster. Shows the pose file from public/. If the file is missing it
 * shows an emoji instead, so a gift never has a broken-image icon.
 */
export function Mascot({
  pose,
  className = "",
  alt = "",
}: {
  pose: Pose;
  className?: string;
  alt?: string;
}) {
  const [failed, setFailed] = useState<string | null>(null);
  const src = MASCOT[pose];

  if (failed === src) {
    return (
      <span
        role="img"
        aria-label={alt || "hamster"}
        className={`inline-flex items-center justify-center text-[5rem] leading-none ${className}`}
      >
        🐹
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      draggable={false}
      onError={() => setFailed(src)}
      className={`select-none object-contain ${className}`}
    />
  );
}
