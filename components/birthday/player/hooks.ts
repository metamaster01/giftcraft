"use client";

import { useEffect, useRef, useState } from "react";

/** Run a function once after `ms`, cancelled automatically if the scene unmounts. */
export function useLater() {
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    const list = timers.current;
    return () => list.forEach(clearTimeout);
  }, []);
  return (fn: () => void, ms: number) => {
    timers.current.push(setTimeout(fn, ms));
  };
}

/**
 * Listens to the microphone and calls `onBlow` when it hears sustained
 * breath-like noise (about a third of a second of loud input).
 * Only starts when `enabled` is true, so the permission prompt appears only
 * when the person chooses it.
 */
export function useBlowDetector(enabled: boolean, onBlow: () => void) {
  const [status, setStatus] = useState<"idle" | "listening" | "denied">("idle");
  const cb = useRef(onBlow);
  cb.current = onBlow;

  useEffect(() => {
    if (!enabled) return;
    let stream: MediaStream | null = null;
    let ctx: AudioContext | null = null;
    let raf = 0;
    let dead = false;

    (async () => {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
        });
        if (dead) return;
        ctx = new AudioContext();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 512;
        ctx.createMediaStreamSource(stream).connect(analyser);
        const data = new Uint8Array(analyser.fftSize);
        let loud = 0;
        setStatus("listening");
        const tick = () => {
          analyser.getByteTimeDomainData(data);
          let sum = 0;
          for (const v of data) {
            const x = (v - 128) / 128;
            sum += x * x;
          }
          const rms = Math.sqrt(sum / data.length);
          loud = rms > 0.12 ? loud + 1 : Math.max(0, loud - 1);
          if (loud > 18) {
            cb.current();
            return;
          }
          raf = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        if (!dead) setStatus("denied");
      }
    })();

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      stream?.getTracks().forEach((t) => t.stop());
      void ctx?.close();
      setStatus("idle");
    };
  }, [enabled]);

  return status;
}
