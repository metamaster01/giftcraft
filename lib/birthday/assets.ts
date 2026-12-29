// /**
//  * THE ONE FILE THAT KNOWS YOUR FILE NAMES.
//  *
//  * Every asset the birthday gift uses is listed here and nowhere else. If a file
//  * has a different extension (say .webp instead of .svg), or you want a
//  * different mascot pose in a scene, change the line below. Nothing else needs
//  * to be touched. A missing file never breaks the gift: the mascot falls back to
//  * an emoji, sounds stay silent and animations are skipped.
//  *
//  * All paths are relative to your `public/` folder.
//  */

// /** The hamster. One file per pose. */
// export const MASCOT = {
//   wave: "/mascot-1.svg",
//   jump: "/mascot-2.svg",
//   cake: "/mascot-3.svg",
//   cheer: "/mascot-4.svg",
//   letter: "/mascot-5.svg",
//   sleepy: "/mascot-6.svg",
// } as const;

// export type Pose = keyof typeof MASCOT;

// /** Which pose is shown where. Swap a pose here if a scene looks wrong. */
// export const SCENE_POSE = {
//   welcome: "jump",
//   welcomeAfter: "wave",
//   cakeBefore: "wave",
//   cakeAfter: "cheer",
//   balloons: "cheer",
//   polaroids: "wave",
//   letter: "letter",
//   finale: "cheer",
//   replay: "sleepy",
// } as const satisfies Record<string, Pose>;

// /** Lottie animations (JSON). */
// export const LOTTIE = {
//   popper: "/animation-1.json",
//   balloonPop: "/animation-2.json",
//   giftBox: "/animation-3.json", // used by the Premium "last gift" moment later
//   envelope: "/animation-4.json",
// } as const;

// /** Sound effects. */
// export const SFX = {
//   popper: "/popper-sound.wav",
//   balloonPop: "/ballon-pop.wav", // your file is spelled "ballon-pop"
//   matchStrike: "/match-strike.m4a",
//   cameraShutter: "/camera-shutter.wav",
//   paperRustle: "/paper-rustle.wav",
//   penScribble: "/pen-scribble.wav",
//   cheer: "/cheer.mp3",
//   cheer2: "/cheer-2.wav",
//   fireworks: "/fireworks.wav",
//   fireworks2: "/firework-2.wav",
//   giftShake: "/gift-shake.wav", // Premium "last gift" moment later
// } as const;

// export type SfxKey = keyof typeof SFX;

// /** 3D models. (Wired in after the first pass; the 2D cake is used until then.) */
// export const MODELS = {
//   cake: "/cake-2.glb",
// } as const;

// /** Background music. Add your tracks here when you have them. */
// export const TRACKS = [
//   // { id: "sunny-day", name: "Sunny Day", src: "/music/sunny-day.mp3" },
// ] as const;








/**
 * THE ONE FILE THAT KNOWS YOUR FILE NAMES.
 *
 * Every asset the birthday gift uses is listed here and nowhere else. If a file
 * has a different extension (say .webp instead of .svg), or you want a
 * different mascot pose in a scene, change the line below. Nothing else needs
 * to be touched. A missing file never breaks the gift: the mascot falls back to
 * an emoji, sounds stay silent and animations are skipped.
 *
 * All paths are relative to your `public/` folder.
 */

/** The hamster. One file per pose. */
export const MASCOT = {
  wave: "/mascot-1.svg",
  jump: "/mascot-2.svg",
  cake: "/mascot-3.svg",
  cheer: "/mascot-4.svg",
  letter: "/mascot-5.svg",
  sleepy: "/mascot-6.svg",
} as const;

export type Pose = keyof typeof MASCOT;




export const MASCOT_VIDEO = {
  wave: "/mascot/mascot-1.webm",
  jump: "/mascot/mascot-2.webm",
  cake: "/mascot/mascot-3.webm",
  cheer: "/mascot/mascot-4.webm",
  letter: "/mascot/mascot-5.webm",
  sleepy: "/mascot/mascot-6.webm",
} as const;

/** Which pose is shown where. Swap a pose here if a scene looks wrong. */
export const SCENE_POSE = {
  welcome: "jump",
  welcomeAfter: "wave",
  cakeBefore: "wave",
  cakeAfter: "cheer",
  balloons: "cheer",
  polaroids: "wave",
  letter: "letter",
  finale: "cheer",
  replay: "sleepy",
} as const satisfies Record<string, Pose>;

/** Lottie animations (JSON). */
export const LOTTIE = {
  popper: "/animation-1.json",
  balloonPop: "/animation-2.json",
  giftBox: "/animation-3.json", // used by the Premium "last gift" moment later
  envelope: "/animation-4.json",
} as const;

/** Sound effects. */
export const SFX = {
  popper: "/popper-sound.wav",
  balloonPop: "/ballon-pop.wav", // your file is spelled "balloon-pop"
  matchStrike: "/match-strike.m4a",
  cameraShutter: "/camera-shutter.wav",
  paperRustle: "/paper-rustle.wav",
  penScribble: "/pen-scribble.wav",
  cheer: "/cheer.mp3",
  cheer2: "/cheer-2.wav",
  fireworks: "/fireworks.wav",
  fireworks2: "/firework-2.wav",
  giftShake: "/gift-shake.mp3", // Premium "last gift" moment later
} as const;

export type SfxKey = keyof typeof SFX;

/**
 * Which cake the gift uses.
 *  "2d" = the drawn cake (always works, tiny)
 *  "3d" = your cake.glb in a 3D scene (needs WebGL; falls back to 2D by itself
 *         if the model fails to load)
 */
export const CAKE_STYLE: "2d" | "3d" = "3d";

// /** 3D cake settings. Tweak these if the model looks too big, small or turned the wrong way. */
// export const CAKE3D = {
//   model: "/cake-2.glb",
//   /** extra scale on top of the automatic fit (1 = fit the frame) */
//   scale: 1,
//   /** turn the model (degrees) if its front faces the wrong way */
//   rotateY: 0,
//   /** move the model up/down (in model units after fitting) */
//   lift: 0,
//   /** how many stick candles to add on top if the model has none of its own */
//   maxCandles: 8,
// } as const;



/** 3D cake settings. Tweak these if the model looks too big, small or turned the wrong way. */
export const CAKE3D = {
  model: "/cake-2.glb",
  /** node names (a regex) that mean "this is a candle" / "this is a baked-in flame" */
  candleNames: "candle|wick",
  flameNames: "flame|fire",
  /** if no node is named like a candle, find candles by shape (thin and tall, up on the cake) */
  findCandlesByShape: true,
  /** extra scale on top of the automatic fit (1 = fit the frame) */
  scale: 1,
  /** turn the model (degrees) if its front faces the wrong way */
  rotateY: 0,
  /** move the model up/down (in model units after fitting) */
  lift: 0,
  /** how many stick candles to add on top if the model has none of its own */
  maxCandles: 8,
} as const;




/**
 * Texture images for the 3D scene (the table the cake sits on and the wall
 * behind it). Give the path WITHOUT an extension: .webp, .jpg, .png and .jpeg
 * are all tried. A missing texture just falls back to a flat colour.
 */
export const TEXTURES = {
  table: "/textures/texture-1",
  wall: "/textures/texture-2",
  cloth: "/textures/texture-3",
  extra: "/textures/texture-4",
} as const;

/** The cat birthday video. Give an .mp4 (and, if you have one, a .webm) with these names. */
export const CLIPS = {
  cat: [
    { src: "/cat-video.mp4", type: "video/mp4" },
    { src: "/cat-video.webm", type: "video/webm" },
  ],
} as const;

/**
 * Background music. The first track is the default.
 * Add more here later and they appear in the "Music" picker.
 */
export const TRACKS = [
  { id: "birthday", name: "Birthday tune", src: "/song-2.m4a" },
] as const;

export type TrackId = (typeof TRACKS)[number]["id"];