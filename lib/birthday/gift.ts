import { z } from "zod";

/**
 * A birthday gift is just data. The builder produces this object, the payment
 * step stores it, and the player plays it. Nothing else knows about the others.
 */

export const RELATIONSHIPS = [
  { id: "friend", label: "Friend", emoji: "🧑‍🤝‍🧑" },
  { id: "partner", label: "Partner", emoji: "💞" },
  { id: "sibling", label: "Brother / Sister", emoji: "🤝" },
  { id: "parent", label: "Mom / Dad", emoji: "🫶" },
  { id: "child", label: "My child", emoji: "🧸" },
  { id: "cousin", label: "Cousin", emoji: "🎈" },
  { id: "colleague", label: "Colleague", emoji: "💼" },
  { id: "other", label: "Someone else", emoji: "✨" },
] as const;
export type RelationshipId = (typeof RELATIONSHIPS)[number]["id"];

export const FLAVOURS = [
  { id: "chocolate", label: "Chocolate", sponge: "#8a5a3c", icing: "#ff4d8d" },
  { id: "strawberry", label: "Strawberry", sponge: "#ff8fb8", icing: "#ffffff" },
  { id: "vanilla", label: "Vanilla", sponge: "#ffe08a", icing: "#ffffff" },
  { id: "mango", label: "Mango", sponge: "#ffa53d", icing: "#fff0b8" },
] as const;
export type FlavourId = (typeof FLAVOURS)[number]["id"];

export const FONTS = [
  { id: "bubbly", label: "Bubbly", css: "var(--font-display)", sample: "Happy Birthday" },
  { id: "friendly", label: "Friendly", css: "var(--font-sans)", sample: "Happy Birthday" },
  { id: "scribble", label: "Scribble", css: "var(--font-hand)", sample: "Happy Birthday" },
] as const;
export type FontId = (typeof FONTS)[number]["id"];

export const PALETTES = [
  { id: "party-pop", label: "Party Pop", bg: "#ffe3ef", main: "#ff4d8d", onMain: "#ffffff", alt: "#ffc93c", pop: "#4cc9f0", confetti: ["#ff4d8d", "#ffc93c", "#4cc9f0", "#06d6a0", "#7b4dff"] },
  { id: "mint-fresh", label: "Mint Fresh", bg: "#d9f8ec", main: "#06d6a0", onMain: "#2b1055", alt: "#ffc93c", pop: "#ff4d8d", confetti: ["#06d6a0", "#ffc93c", "#ff4d8d", "#4cc9f0", "#7b4dff"] },
  { id: "sky-high", label: "Sky High", bg: "#d8f1fb", main: "#4cc9f0", onMain: "#2b1055", alt: "#ff4d8d", pop: "#ffc93c", confetti: ["#4cc9f0", "#ff4d8d", "#ffc93c", "#06d6a0", "#7b4dff"] },
  { id: "grape-soda", label: "Grape Soda", bg: "#e9e0ff", main: "#7b4dff", onMain: "#ffffff", alt: "#ffc93c", pop: "#06d6a0", confetti: ["#7b4dff", "#ffc93c", "#06d6a0", "#ff4d8d", "#4cc9f0"] },
] as const;
export type PaletteId = (typeof PALETTES)[number]["id"];

export const LIMITS = {
  name: 20,
  from: 24,
  wish: 80,
  reason: 60,
  reasons: 5,
  photos: 5,
  caption: 50,
  letter: 700,
} as const;

/* -------------------------------------------------------------------------- */
/* The validated gift (what gets stored and played)                            */
/* -------------------------------------------------------------------------- */

const ids = <T extends readonly { id: string }[]>(list: T) =>
  z.enum(list.map((x) => x.id) as [T[number]["id"], ...T[number]["id"][]]);

export const giftSchema = z.object({
  v: z.literal(1),
  template: z.literal("birthday-party"),
  star: z.object({
    name: z.string().trim().min(1).max(LIMITS.name),
    age: z.number().int().min(1).max(120),
  }),
  from: z.object({
    name: z.string().trim().min(1).max(LIMITS.from),
    relationship: ids(RELATIONSHIPS),
  }),
  cake: z.object({
    flavour: ids(FLAVOURS),
    wish: z.string().trim().max(LIMITS.wish),
  }),
  reasons: z.array(z.string().trim().min(1).max(LIMITS.reason)).max(LIMITS.reasons),
  photos: z
    .array(z.object({ id: z.string().min(1), caption: z.string().trim().max(LIMITS.caption) }))
    .max(LIMITS.photos),
  letter: z.string().trim().max(LIMITS.letter),
  look: z.object({
    font: ids(FONTS),
    palette: ids(PALETTES),
    song: z.string().nullable(),
  }),
});
export type Gift = z.infer<typeof giftSchema>;

/* -------------------------------------------------------------------------- */
/* The draft (what the wizard edits: everything is a loose string)             */
/* -------------------------------------------------------------------------- */

export type Draft = {
  name: string;
  age: string;
  fromName: string;
  relationship: RelationshipId | "";
  flavour: FlavourId;
  wish: string;
  reasons: string[]; // always LIMITS.reasons long; empty string = not filled
  photos: { id: string; caption: string }[];
  letter: string;
  font: FontId;
  palette: PaletteId;
  song: string | null;
};

export const emptyDraft = (): Draft => ({
  name: "",
  age: "",
  fromName: "",
  relationship: "",
  flavour: "chocolate",
  wish: "",
  reasons: Array.from({ length: LIMITS.reasons }, () => ""),
  photos: [],
  letter: "",
  font: "bubbly",
  palette: "party-pop",
  song: null,
});

/** Turn the wizard's loose draft into a validated gift, or say what is missing. */
export function toGift(d: Draft): { ok: true; gift: Gift } | { ok: false; problems: string[] } {
  const parsed = giftSchema.safeParse({
    v: 1,
    template: "birthday-party",
    star: { name: d.name, age: Number.parseInt(d.age, 10) },
    from: { name: d.fromName, relationship: d.relationship || "other" },
    cake: { flavour: d.flavour, wish: d.wish },
    reasons: d.reasons.map((r) => r.trim()).filter(Boolean),
    photos: d.photos,
    letter: d.letter,
    look: { font: d.font, palette: d.palette, song: d.song },
  });
  if (parsed.success) return { ok: true, gift: parsed.data };
  return { ok: false, problems: parsed.error.issues.map((i) => i.path.join(".") || i.message) };
}

export const paletteOf = (id: PaletteId) => PALETTES.find((p) => p.id === id) ?? PALETTES[0];
export const fontOf = (id: FontId) => FONTS.find((f) => f.id === id) ?? FONTS[0];
export const flavourOf = (id: FlavourId) => FLAVOURS.find((f) => f.id === id) ?? FLAVOURS[0];
