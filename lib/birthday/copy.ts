import type { RelationshipId } from "./gift";

/**
 * Suggested lines so nobody stares at an empty box. Tapping a suggestion fills
 * the box and the person can edit it. All original wording.
 */

type Group = "friend" | "partner" | "sibling" | "parent" | "child" | "colleague";

const GROUP: Record<RelationshipId, Group> = {
  friend: "friend",
  partner: "partner",
  sibling: "sibling",
  parent: "parent",
  child: "child",
  cousin: "friend",
  colleague: "colleague",
  other: "friend",
};

const REASONS: Record<Group, string[]> = {
  friend: [
    "You make boring days fun",
    "You always have my back",
    "Your laugh is the loudest in the room",
    "Best partner in crime ever",
    "You remember the little things",
    "You never judge my bad ideas",
    "Chai tastes better with you",
  ],
  partner: [
    "You make me smile without trying",
    "Home is wherever you are",
    "You get my weird jokes",
    "You're my favourite person",
    "Every day with you feels like a holiday",
    "You still give me butterflies",
  ],
  sibling: [
    "You were my first best friend",
    "You've seen my worst moments and stayed",
    "You steal my snacks and I'd still choose you",
    "Nobody makes me laugh like you do",
    "You always know when I'm faking fine",
    "We have jokes no one else gets",
  ],
  parent: [
    "You taught me how to be brave",
    "Your hugs fix everything",
    "You believed in me before I did",
    "Home is where you are",
    "You gave up so much for us",
    "Your advice is always right (annoyingly)",
  ],
  child: [
    "You make every day an adventure",
    "Your giggle is my favourite sound",
    "You make me proud every single day",
    "You turned our house into a home",
    "You ask the best questions",
    "Watching you grow is my favourite thing",
  ],
  colleague: [
    "You make Mondays bearable",
    "You always know the answer",
    "Best desk neighbour ever",
    "You bring the snacks and the good vibes",
    "You make teamwork feel easy",
    "You never miss a chance to cheer us on",
  ],
};

const LETTERS: Record<Group, string[]> = {
  friend: [
    "Dear {name},\n\nAnother year, another reason to celebrate you. Thank you for the endless laughs, the late-night chats and for being there whenever I needed you.\n\nI hope this year brings you everything you wish for, and a few surprises you didn't.\n\nHappy Birthday!",
    "Hey {name},\n\nToday is all about you. You make life lighter just by being in it. Keep being exactly who you are.\n\nEat the cake, make a wish, and let's make this the best year yet.",
  ],
  partner: [
    "My dearest {name},\n\nEvery day with you feels like a gift, and today I wanted to give you one back. Thank you for loving me the way you do.\n\nI can't wait for every birthday we still get to share.\n\nHappy Birthday, my love.",
    "Dear {name},\n\nYou are my favourite person, my calm and my chaos. Today the whole world gets to celebrate you, but I'm the luckiest because I get to do it up close.\n\nI love you. Happy Birthday.",
  ],
  sibling: [
    "Dear {name},\n\nWe've fought over the remote, the last slice and a million small things, but I wouldn't trade you for anything. You're my person, always.\n\nHappy Birthday. Now where's my share of the cake?",
    "Hey {name},\n\nGrowing up with you was the best part of growing up. Thank you for always being on my side.\n\nHave an amazing birthday!",
  ],
  parent: [
    "Dear {name},\n\nThank you for everything you've done, big and small, seen and unseen. Whatever I am today, a lot of it is because of you.\n\nI hope today gives you back a little of the joy you've given us.\n\nHappy Birthday.",
    "To my favourite person,\n\nYou deserve all the cake, all the love and a day without a single worry. Thank you for being you.\n\nHappy Birthday, {name}!",
  ],
  child: [
    "My dear {name},\n\nFrom the day you arrived, every day has been brighter. Watching you grow, laugh and try new things is the greatest joy of my life.\n\nI'm so proud of you. Happy Birthday, my star!",
    "Happy Birthday, {name}!\n\nYou make our world so much more fun. Keep being curious, kind and brave. We love you to the moon and back.",
  ],
  colleague: [
    "Hi {name},\n\nWishing you a fantastic birthday! Thank you for being such a great teammate and for making work a happier place.\n\nHere's to a year of great things. Enjoy your day!",
    "Dear {name},\n\nHappy Birthday! Today, no deadlines, only cake. You've earned it.\n\nThanks for being awesome to work with.",
  ],
};

export const reasonIdeas = (r: RelationshipId | "") => REASONS[GROUP[r || "other"]];

export const letterIdeas = (r: RelationshipId | "", name: string) =>
  LETTERS[GROUP[r || "other"]].map((t) => t.replaceAll("{name}", name.trim() || "friend"));

/** Short prompts the hamster says in the wizard. */
export const HAMSTER = {
  star: "Who are we celebrating today?",
  you: "And who's the awesome person making this?",
  cake: "Cake time! Pick a flavour.",
  reasons: "Pop a balloon, read a reason. Add up to five.",
  photos: "Add a few photos. They'll print out like instant pictures.",
  letter: "Now the heart of it: your own words.",
  look: "Make it look like them.",
} as const;
