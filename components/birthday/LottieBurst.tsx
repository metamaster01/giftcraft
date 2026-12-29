"use client";

import { useEffect, useState } from "react";
import { LottieSvg } from "lottie-react";

/**
 * Plays a Lottie file once, then removes itself. If the file is missing or
 * broken it renders nothing, so scenes never wait on it.
 */
export function LottieBurst({
  src,
  className = "",
  onDone,
}: {
  src: string;
  className?: string;
  onDone?: () => void;
}) {
  const [state, setState] = useState<"checking" | "ok" | "gone">("checking");

  // check the file exists first, so a 404 never reaches the animation engine
  useEffect(() => {
    let alive = true;
    fetch(src, { method: "HEAD" })
      .then((r) => alive && setState(r.ok ? "ok" : "gone"))
      .catch(() => alive && setState("gone"));
    return () => {
      alive = false;
    };
  }, [src]);

  useEffect(() => {
    if (state === "gone") onDone?.();
  }, [state, onDone]);

  if (state !== "ok") return null;
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <LottieSvg
        src={src}
        autoplay
        loop={false}
        subscriptions={{
          complete: () => {
            setState("gone");
          },
          error: () => setState("gone"),
        }}
      />
    </div>
  );
}
