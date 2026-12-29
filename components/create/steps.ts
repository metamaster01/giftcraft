import type { Pose } from "@/lib/birthday/assets";
import type { Draft } from "@/lib/birthday/gift";

/**
 * The wizard's questions, in order. To add a question: add it here, add a view
 * for its `id` in StepViews.tsx, and add the field to `Draft` in gift.ts.
 */

export type StepId = "star" | "you" | "cake" | "reasons" | "photos" | "letter" | "look";

export type Step = {
  id: StepId;
  title: (d: Draft) => string;
  sub: string;
  pose: Pose;
  /** skippable steps show a Skip button, and an empty step is left out of the gift */
  skippable: boolean;
  /** short name used in the progress bar tooltip */
  short: string;
};

export const STEPS: Step[] = [
  { id: "star", short: "Star", title: () => "Who's the birthday star?", sub: "Their name will bounce across the screen.", pose: "jump", skippable: false },
  { id: "you", short: "You", title: (d) => `Who's it from${d.name ? `, for ${d.name}` : ""}?`, sub: "So the gift can say it came from you.", pose: "wave", skippable: false },
  { id: "cake", short: "Cake", title: () => "Pick the cake", sub: "They'll light the candles on this one.", pose: "cake", skippable: false },
  { id: "reasons", short: "Balloons", title: () => "Why do you love them?", sub: "Each reason is hidden inside a balloon. Add up to five.", pose: "cheer", skippable: true },
  { id: "photos", short: "Photos", title: () => "Add some photos", sub: "They print out one by one, like instant pictures.", pose: "wave", skippable: true },
  { id: "letter", short: "Letter", title: () => "Write them a letter", sub: "It writes itself, line by line, inside a sealed envelope.", pose: "letter", skippable: true },
  { id: "look", short: "Look", title: () => "Make it look like them", sub: "Pick a font and colours. You can change these any time.", pose: "jump", skippable: false },
];

/** Can the person move on from this step? */
export function stepError(id: StepId, d: Draft): string | null {
  switch (id) {
    case "star": {
      if (!d.name.trim()) return "Add their name to continue.";
      const age = Number.parseInt(d.age, 10);
      if (!Number.isFinite(age) || age < 1 || age > 120) return "Add an age between 1 and 120.";
      return null;
    }
    case "you":
      return d.fromName.trim() ? null : "Add your name so they know who it's from.";
    default:
      return null;
  }
}
