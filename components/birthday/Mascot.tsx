// "use client";

// import { useState } from "react";
// import { MASCOT, type Pose } from "@/lib/birthday/assets";

// /**
//  * The hamster. Shows the pose file from public/. If the file is missing it
//  * shows an emoji instead, so a gift never has a broken-image icon.
//  */
// export function Mascot({
//   pose,
//   className = "",
//   alt = "",
// }: {
//   pose: Pose;
//   className?: string;
//   alt?: string;
// }) {
//   const [failed, setFailed] = useState<string | null>(null);
//   const src = MASCOT[pose];

//   if (failed === src) {
//     return (
//       <span
//         role="img"
//         aria-label={alt || "hamster"}
//         className={`inline-flex items-center justify-center text-[5rem] leading-none ${className}`}
//       >
//         🐹
//       </span>
//     );
//   }
//   return (
//     // eslint-disable-next-line @next/next/no-img-element
//     <img
//       src={src}
//       alt={alt}
//       draggable={false}
//       onError={() => setFailed(src)}
//       className={`select-none object-contain ${className}`}
//     />
//   );
// }






"use client";

import { useEffect, useRef, useState } from "react";
import { MASCOT, MASCOT_VIDEO, type Pose } from "@/lib/birthday/assets";

type Kind = "video" | "svg" | "emoji";

function canPlayWebm() {
  try {
    return document.createElement("video").canPlayType('video/webm; codecs="vp9"') !== "";
  } catch {
    return false;
  }
}

/**
 * The hamster. Plays the animated .webm for the pose (public/mascot/).
 * If the browser can't play webm, or the file is missing, it falls back to the
 * .svg, and if that is missing too, to an emoji, so a gift never shows a broken image.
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
  const [failed, setFailed] = useState<{ video: string | null; svg: string | null }>({ video: null, svg: null });
  const [webm, setWebm] = useState(true);
  const video = useRef<HTMLVideoElement>(null);
  const vSrc = MASCOT_VIDEO[pose];
  const sSrc = MASCOT[pose];

  useEffect(() => {
    if (!canPlayWebm()) setWebm(false);
  }, []);

  const kind: Kind = webm && failed.video !== vSrc ? "video" : failed.svg !== sSrc ? "svg" : "emoji";

  // people who ask their phone for less motion get a still frame
  useEffect(() => {
    if (kind !== "video") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) video.current?.pause();
  }, [kind, vSrc]);

  if (kind === "emoji") {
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

  if (kind === "video") {
    return (
      <video
        key={vSrc}
        ref={video}
        src={vSrc}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        onError={() => setFailed((f) => ({ ...f, video: vSrc }))}
        className={`pointer-events-none select-none object-contain ${className}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={sSrc}
      alt={alt}
      draggable={false}
      onError={() => setFailed((f) => ({ ...f, svg: sSrc }))}
      className={`select-none object-contain ${className}`}
    />
  );
}