/**
 * All landing-page content lives here, so changing a name, price or sentence
 * never means hunting through components.
 */

export const BRAND = {
  /** Placeholder name. Change it here and the logo, footer and metadata follow. */
  name: "GiftCraft",
  tagline: "Interactive gifts they can actually play",
  description:
    "Build a tiny interactive gift in minutes: light a candle, solve a puzzle, chase a cheeky No button. Add your photos, words and music, and share it as one link. From ₹150.",
};

/**
 * Contact & business details used on Terms, Privacy, Refunds and the footer.
 * Replace these placeholders with your real details before launching.
 */
export const LEGAL = {
  legalName: BRAND.name,
  email: "support@giftcraft.in",
  phone: "+91 XXXXX XXXXX",
  /** Digits only with country code (e.g. "919876543210"). Leave empty to hide the WhatsApp link. */
  whatsapp: "",
  address: "India",
  grievanceOfficer: `Grievance Officer, ${BRAND.name}`,
  lastUpdated: "December 30, 2026",
  linkDays: 90,
};

export const NAV = [
  { label: "How it works", href: "/#how" },
  { label: "Occasions", href: "/#occasions" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

export const STEPS = [
  {
    n: 1,
    title: "Pick a vibe",
    text: "Choose an occasion and a template. Each one has its own little game: a candle to light, a puzzle to solve, a button that runs away.",
    tint: "pink",
  },
  {
    n: 2,
    title: "Make it yours",
    text: "Answer a few simple questions, add photos, write a letter or record your voice. Skip any page you don't want.",
    tint: "sun",
  },
  {
    n: 3,
    title: "Send one link",
    text: "Preview the whole thing first. Love it? Pay by UPI and share the link on WhatsApp. No app needed on their side.",
    tint: "mint",
  },
] as const;

export type Occasion = {
  id: string;
  name: string;
  tagline: string;
  status: "live" | "soon";
  /** where the "Create" button goes once the builder exists */
  href: string;
  tint: "pink" | "sun" | "mint";
};

export const OCCASIONS: Occasion[] = [
  {
    id: "birthday",
    name: "Birthday",
    tagline: "A candle to light, photos that pop and a letter in your own words.",
    status: "live",
    href: "/create/birthday",
    tint: "pink",
  },
  {
    id: "proposal",
    name: "Proposal",
    tagline: "Soft and romantic, with one big question and a very pushy Yes button.",
    status: "soon",
    href: "/create/proposal",
    tint: "sun",
  },
  {
    id: "puzzle",
    name: "Photo puzzle",
    tagline: "They piece your favourite photo together to unlock a secret note.",
    status: "soon",
    href: "/create/puzzle",
    tint: "mint",
  },
];

export const MORE_OCCASIONS = [
  { emoji: "💞", label: "Anniversary" },
  { emoji: "🌷", label: "Sorry" },
  { emoji: "👋", label: "Farewell" },
  { emoji: "🙏", label: "Thank you" },
  { emoji: "🤝", label: "Friendship" },
  { emoji: "🎓", label: "Congrats" },
];

export const TICKER = [
  "Birthdays",
  "Proposals",
  "Anniversaries",
  "Sorry gifts",
  "Farewells",
  "Thank-yous",
  "Friendship",
  "Just because",
];

export const FEATURES = [
  {
    icon: "touch",
    title: "Things to touch",
    text: "Light the candle, blow it out, chase the No button. Your gift reacts to every tap.",
    tint: "pink",
  },
  {
    icon: "sound",
    title: "Sound that feels right",
    text: "Pick a song from our library. Soft whooshes and pops play as each page arrives.",
    tint: "sky",
  },
  {
    icon: "look",
    title: "Your look",
    text: "Choose fonts, colours and a theme, so it feels like you and not a template.",
    tint: "sun",
  },
  {
    icon: "cinema",
    title: "Cinematic transitions",
    text: "Spotlights, curtains and iris wipes carry them from one page to the next.",
    tint: "grape",
  },
  {
    icon: "voice",
    title: "Your voice, your words",
    text: "Record a short voice note that plays with your letter. It lands harder than any text.",
    tint: "mint",
  },
  {
    icon: "link",
    title: "One link, any phone",
    text: "No app, no login. They tap your link and it opens right in the browser.",
    tint: "tangerine",
  },
] as const;

export const PLANS = [
  {
    id: "classic",
    name: "Classic",
    price: 150,
    blurb: "Everything you need for a gift that feels special.",
    tint: "sun",
    cta: "Start with Classic",
    perks: [
      "Bright, playful themes",
      "Up to 5 photos in your slideshow",
      "Candle, letter and more pages",
      "Pick your song, font and colours",
      "Voice note with your letter",
      "Link stays live for 90 days",
    ],
  },
  {
    id: "premium",
    name: "Premium",
    price: 199,
    blurb: "More pages, more motion and more wow.",
    tint: "pink",
    badge: "More magic",
    cta: "Go Premium",
    perks: [
      "Everything in Classic",
      "Up to 8 photos in your slideshow",
      "Curtain and photo-morph transitions",
      "Extra pages and richer sparkle effects",
      "Neon and night-mode themes",
      "Link stays live for 90 days",
    ],
  },
] as const;

export const FAQ = [
  {
    q: "Does the person I'm sending it to need an app?",
    a: "No. Your gift is a link that opens in any phone browser. They tap it and it plays.",
  },
  {
    q: "Do I need to create an account?",
    a: "No login at all. You give us a phone number and email at checkout so we can send you the link.",
  },
  {
    q: "Can I see it before I pay?",
    a: "Yes. You build the whole gift and play it through as a full preview. You only pay when you're happy with it.",
  },
  {
    q: "How long does the link work?",
    a: "Your gift stays live for 90 days after you publish it.",
  },
  {
    q: "What can I put in my gift?",
    a: "Your photos, your own words, an optional voice note, and a song from our library. You can skip any page you don't need.",
  },
  {
    q: "How do I pay?",
    a: "UPI, cards and netbanking, all through a secure payment page. Prices are in rupees: ₹150 for Classic and ₹199 for Premium.",
  },
  {
    q: "Are my photos and messages private?",
    a: "Your gift lives at a private link that only people you share it with can open. It isn't listed or searchable anywhere.",
  },
];

export const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "Occasions", href: "/#occasions" },
      { label: "Pricing", href: "/#pricing" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "FAQ", href: "/#faq" },
      { label: "Contact", href: `mailto:${LEGAL.email}` },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
      { label: "Refunds", href: "/refunds" },
    ],
  },
];
