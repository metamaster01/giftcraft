"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Mascot } from "@/components/birthday/Mascot";
import { HAMSTER } from "@/lib/birthday/copy";
import { useDraft } from "@/lib/birthday/draft";
import { StepView } from "./StepViews";
import { STEPS, stepError } from "./steps";
import { CreateHeader } from "./CreateHeader";

const STEP_KEY = "gc:birthday:step";

/** One question per screen, with a hamster guide, progress, Back and Skip. */
export function Wizard() {
  const router = useRouter();
  const { draft, update, ready } = useDraft();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [error, setError] = useState<string | null>(null);

  // come back to the same question after a refresh
  useEffect(() => {
    try {
      const saved = Number(window.sessionStorage.getItem(STEP_KEY));
      if (Number.isInteger(saved) && saved > 0 && saved < STEPS.length) setI(saved);
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    try {
      window.sessionStorage.setItem(STEP_KEY, String(i));
    } catch {
      /* ignore */
    }
  }, [i]);

  const step = STEPS[i];
  const last = i === STEPS.length - 1;

  const go = (to: number) => {
    setDir(to > i ? 1 : -1);
    setError(null);
    setI(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const forward = () => {
    const problem = stepError(step.id, draft);
    if (problem) return setError(problem);
    if (last) router.push("/create/birthday/preview");
    else go(i + 1);
  };

  const skip = () => {
    if (step.id === "reasons") update({ reasons: draft.reasons.map(() => "") });
    if (step.id === "photos") update({ photos: [] });
    if (step.id === "letter") update({ letter: "" });
    go(i + 1);
  };

  const speech =
    step.id === "you" && draft.name.trim() ? `Nice! A gift for ${draft.name.trim()}. And you are…?` : HAMSTER[step.id];

  if (!ready) return <div className="min-h-dvh bg-cream" />;

  return (
    <div className="flex min-h-dvh flex-col bg-cream">
      <CreateHeader
        right={
          <button
            type="button"
            onClick={() => router.push("/create/birthday")}
            className="font-display text-base font-bold underline decoration-2 underline-offset-4"
          >
            Exit
          </button>
        }
      />

      {/* progress */}
      <div className="mx-auto w-full max-w-5xl px-4 pt-5">
        <ol className="flex gap-1.5" aria-label="Progress">
          {STEPS.map((s, k) => (
            <li key={s.id} className="flex-1">
              <button
                type="button"
                disabled={k > i}
                onClick={() => go(k)}
                aria-label={`${s.short}${k === i ? " (current)" : ""}`}
                aria-current={k === i ? "step" : undefined}
                className={`h-3 w-full rounded-full border-[3px] border-ink transition-colors ${
                  k < i ? "bg-mint" : k === i ? "bg-pink" : "bg-white"
                }`}
              />
            </li>
          ))}
        </ol>
        <p className="mt-2 text-sm font-bold text-ink-soft">
          Question {i + 1} of {STEPS.length} · <span className="text-ink">{step.short}</span>
        </p>
      </div>

      <main className="mx-auto grid w-full max-w-5xl flex-1 gap-6 px-4 pt-4 pb-32 md:grid-cols-[17rem_1fr] md:gap-10 md:pt-8">
        {/* hamster guide */}
        <aside className="flex items-end gap-3 md:sticky md:top-28 md:flex-col md:items-center md:self-start">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.pose + i}
              initial={{ y: 30, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.1 } }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
              className="w-24 flex-none md:w-56"
            >
              <Mascot pose={step.pose} className="w-full" />
            </motion.div>
          </AnimatePresence>
          <motion.p
            key={speech}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-2xl border-[3px] border-ink bg-white px-4 py-2.5 font-hand text-2xl leading-tight shadow-pop-sm md:text-center"
          >
            {speech}
          </motion.p>
        </aside>

        {/* the question */}
        <section>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={step.id}
              custom={dir}
              initial={{ opacity: 0, x: dir * 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -40, transition: { duration: 0.12 } }}
              transition={{ duration: 0.22 }}
              className="card-pop p-6 sm:p-8"
            >
              <h1 className="text-4xl font-extrabold sm:text-5xl">{step.title(draft)}</h1>
              <p className="mt-2 mb-7 text-lg text-ink-soft">{step.sub}</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  // Enter moves on only from single-line steps
                  if (step.id === "star" || step.id === "you") forward();
                }}
              >
                <StepView id={step.id} draft={draft} update={update} />
              </form>
              {error ? (
                <p role="alert" className="mt-5 rounded-xl border-[3px] border-pink bg-pink-soft px-4 py-2 font-bold">
                  {error}
                </p>
              ) : null}
              {step.skippable ? (
                <p className="mt-5 text-sm font-semibold text-ink-soft">
                  Not for you? Skip it and this page simply won&apos;t appear in the gift.
                </p>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      {/* sticky nav */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t-[3px] border-ink bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => go(i - 1)}
            disabled={i === 0}
            className="btn btn-sm btn-white disabled:invisible"
          >
            ← Back
          </button>
          <div className="flex items-center gap-3">
            {step.skippable ? (
              <button type="button" onClick={skip} className="font-display text-lg font-bold underline decoration-2 underline-offset-4">
                Skip
              </button>
            ) : null}
            <button type="button" onClick={forward} className="btn btn-pink">
              {last ? "Preview my gift 🎁" : "Next ➜"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
