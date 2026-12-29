// "use client";

// import { useEffect, useRef, useState } from "react";
// import { reasonIdeas, letterIdeas } from "@/lib/birthday/copy";
// import {
//   FLAVOURS,
//   FONTS,
//   LIMITS,
//   PALETTES,
//   RELATIONSHIPS,
//   paletteOf,
//   fontOf,
//   type Draft,
// } from "@/lib/birthday/gift";
// import { addPhoto, getPhotoBlob, PhotoError, removePhoto } from "@/lib/birthday/photos";
// import { Chip, Counter, Field, inputClass } from "./fields";
// import type { StepId } from "./steps";

// type View = { draft: Draft; update: (patch: Partial<Draft>) => void };

// /* -------------------------------------------------------------------------- */

// function StarStep({ draft, update }: View) {
//   return (
//     <div className="grid gap-6">
//       <Field label="Their name" htmlFor="name">
//         <input
//           id="name"
//           autoFocus
//           autoComplete="off"
//           maxLength={LIMITS.name}
//           value={draft.name}
//           onChange={(e) => update({ name: e.target.value })}
//           placeholder="e.g. Aarav"
//           className={inputClass}
//         />
//       </Field>
//       <Field label="Turning" hint="their new age" htmlFor="age">
//         <input
//           id="age"
//           inputMode="numeric"
//           autoComplete="off"
//           maxLength={3}
//           value={draft.age}
//           onChange={(e) => update({ age: e.target.value.replace(/\D/g, "") })}
//           placeholder="e.g. 21"
//           className={`${inputClass} max-w-40`}
//         />
//       </Field>
//     </div>
//   );
// }

// function YouStep({ draft, update }: View) {
//   return (
//     <div className="grid gap-6">
//       <Field label="Your name" htmlFor="from">
//         <input
//           id="from"
//           autoFocus
//           autoComplete="off"
//           maxLength={LIMITS.from}
//           value={draft.fromName}
//           onChange={(e) => update({ fromName: e.target.value })}
//           placeholder="e.g. Riya"
//           className={inputClass}
//         />
//       </Field>
//       <Field label={`${draft.name.trim() || "They"} ${draft.name.trim() ? "is" : "are"} your…`} hint="helps us suggest the right words">
//         <div className="flex flex-wrap gap-2.5">
//           {RELATIONSHIPS.map((r) => (
//             <Chip key={r.id} active={draft.relationship === r.id} onClick={() => update({ relationship: r.id })}>
//               <span aria-hidden="true">{r.emoji} </span>
//               {r.label}
//             </Chip>
//           ))}
//         </div>
//       </Field>
//     </div>
//   );
// }

// const WISHES = ["May all your dreams come true", "Wishing you a year full of joy", "Here's to your best year yet"];

// function CakeStep({ draft, update }: View) {
//   return (
//     <div className="grid gap-7">
//       <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//         {FLAVOURS.map((f) => {
//           const on = draft.flavour === f.id;
//           return (
//             <button
//               key={f.id}
//               type="button"
//               aria-pressed={on}
//               onClick={() => update({ flavour: f.id })}
//               className={`flex flex-col items-center gap-2 rounded-3xl border-[3px] border-ink p-4 font-display text-lg font-bold transition hover:-translate-y-1 ${
//                 on ? "bg-sun shadow-pop" : "bg-white shadow-pop-sm"
//               }`}
//             >
//               <svg viewBox="0 0 80 64" className="w-16" aria-hidden="true">
//                 <rect x="6" y="26" width="68" height="32" rx="10" fill={f.sponge} stroke="var(--color-ink)" strokeWidth="3.5" />
//                 <path d="M6 34 Q16 46 26 34 Q36 46 46 34 Q56 46 66 34 H74 V32 Q74 26 68 26 H12 Q6 26 6 32Z" fill={f.icing} stroke="var(--color-ink)" strokeWidth="3.5" strokeLinejoin="round" />
//                 <rect x="36" y="8" width="8" height="20" rx="3" fill="var(--color-pink)" stroke="var(--color-ink)" strokeWidth="3" />
//                 <path d="M40 8 C35 4 37 -1 40 -5 C43 -1 45 4 40 8Z" fill="#ffb703" stroke="var(--color-ink)" strokeWidth="2.5" />
//               </svg>
//               {f.label}
//             </button>
//           );
//         })}
//       </div>

//       <Field label="A wish for them" hint="optional, shown while the candles burn" htmlFor="wish">
//         <input
//           id="wish"
//           maxLength={LIMITS.wish}
//           value={draft.wish}
//           onChange={(e) => update({ wish: e.target.value })}
//           placeholder="e.g. May all your dreams come true"
//           className={inputClass}
//         />
//         <div className="mt-3 flex flex-wrap gap-2">
//           {WISHES.map((w) => (
//             <Chip key={w} active={draft.wish === w} onClick={() => update({ wish: w })}>
//               {w}
//             </Chip>
//           ))}
//         </div>
//       </Field>
//     </div>
//   );
// }

// function ReasonsStep({ draft, update }: View) {
//   const ideas = reasonIdeas(draft.relationship).filter((i) => !draft.reasons.includes(i));
//   const setAt = (i: number, v: string) => update({ reasons: draft.reasons.map((r, k) => (k === i ? v : r)) });
//   const addIdea = (idea: string) => {
//     const slot = draft.reasons.findIndex((r) => !r.trim());
//     if (slot >= 0) setAt(slot, idea);
//   };
//   const full = draft.reasons.every((r) => r.trim());

//   return (
//     <div className="grid gap-5">
//       <ol className="grid gap-3">
//         {draft.reasons.map((r, i) => (
//           <li key={i} className="flex items-center gap-3">
//             <span className="grid size-10 flex-none place-items-center rounded-full border-[3px] border-ink bg-(--color-sun) font-display text-lg font-extrabold">
//               {i + 1}
//             </span>
//             <input
//               aria-label={`Reason ${i + 1}`}
//               maxLength={LIMITS.reason}
//               value={r}
//               onChange={(e) => setAt(i, e.target.value)}
//               placeholder={i === 0 ? "e.g. You make every day fun" : "Another reason (optional)"}
//               className={`${inputClass} py-2.5 text-base`}
//             />
//           </li>
//         ))}
//       </ol>
//       <div>
//         <p className="mb-2 font-display text-base font-bold">Need ideas? Tap one:</p>
//         <div className="flex flex-wrap gap-2">
//           {ideas.slice(0, 6).map((idea) => (
//             <Chip key={idea} disabled={full} onClick={() => addIdea(idea)}>
//               + {idea}
//             </Chip>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// function PhotosStep({ draft, update }: View) {
//   const [thumbs, setThumbs] = useState<Record<string, string>>({});
//   const [error, setError] = useState<string | null>(null);
//   const [busy, setBusy] = useState(false);
//   const input = useRef<HTMLInputElement>(null);
//   const made = useRef<string[]>([]);

//   // show thumbnails for photos saved earlier
//   useEffect(() => {
//     let alive = true;
//     (async () => {
//       const next: Record<string, string> = {};
//       for (const p of draft.photos) {
//         const blob = await getPhotoBlob(p.id);
//         if (blob) {
//           const url = URL.createObjectURL(blob);
//           made.current.push(url);
//           next[p.id] = url;
//         }
//       }
//       if (alive) setThumbs(next);
//     })();
//     return () => {
//       alive = false;
//       made.current.forEach((u) => URL.revokeObjectURL(u));
//       made.current = [];
//     };
//     // only on first show
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const onPick = async (files: FileList | null) => {
//     if (!files?.length) return;
//     setError(null);
//     setBusy(true);
//     const room = LIMITS.photos - draft.photos.length;
//     const added: Draft["photos"] = [];
//     const urls: Record<string, string> = {};
//     for (const file of Array.from(files).slice(0, room)) {
//       try {
//         const id = await addPhoto(file);
//         const blob = await getPhotoBlob(id);
//         if (blob) {
//           const url = URL.createObjectURL(blob);
//           made.current.push(url);
//           urls[id] = url;
//         }
//         added.push({ id, caption: "" });
//       } catch (e) {
//         setError(e instanceof PhotoError ? e.message : "Something went wrong with that photo.");
//       }
//     }
//     if (files.length > room) setError(`Classic gifts hold up to ${LIMITS.photos} photos. We added the first ${room}.`);
//     setThumbs((t) => ({ ...t, ...urls }));
//     update({ photos: [...draft.photos, ...added] });
//     setBusy(false);
//     if (input.current) input.current.value = "";
//   };

//   const remove = async (id: string) => {
//     await removePhoto(id);
//     update({ photos: draft.photos.filter((p) => p.id !== id) });
//   };

//   const setCaption = (id: string, caption: string) =>
//     update({ photos: draft.photos.map((p) => (p.id === id ? { ...p, caption } : p)) });

//   const canAdd = draft.photos.length < LIMITS.photos;

//   return (
//     <div className="grid gap-5">
//       <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
//         {draft.photos.map((p, i) => (
//           <li key={p.id} className="relative rounded-2xl border-[3px] border-ink bg-white p-2 shadow-pop-sm" style={{ rotate: `${(i % 2 ? 1 : -1) * 1.5}deg` }}>
//             {thumbs[p.id] ? (
//               // eslint-disable-next-line @next/next/no-img-element
//               <img src={thumbs[p.id]} alt="" className="aspect-square w-full rounded-lg object-cover" />
//             ) : (
//               <div className="grid aspect-square w-full place-items-center rounded-lg bg-cream-deep text-sm font-bold text-ink-soft">
//                 Loading…
//               </div>
//             )}
//             <input
//               aria-label={`Caption for photo ${i + 1}`}
//               maxLength={LIMITS.caption}
//               value={p.caption}
//               onChange={(e) => setCaption(p.id, e.target.value)}
//               placeholder="Add a caption"
//               className="mt-2 w-full rounded-lg border-2 border-ink/20 px-2 py-1 font-hand text-xl outline-none focus:border-grape"
//             />
//             <button
//               type="button"
//               aria-label={`Remove photo ${i + 1}`}
//               onClick={() => remove(p.id)}
//               className="absolute -top-3 -right-3 grid size-8 place-items-center rounded-full border-[3px] border-ink bg-pink text-white shadow-pop-sm"
//             >
//               ✕
//             </button>
//           </li>
//         ))}

//         {canAdd ? (
//           <li>
//             <button
//               type="button"
//               disabled={busy}
//               onClick={() => input.current?.click()}
//               className="grid aspect-square w-full place-items-center rounded-2xl border-[3px] border-dashed border-ink bg-white/70 p-2 text-center font-display text-lg font-bold transition hover:-translate-y-0.5 hover:bg-sun-soft disabled:opacity-60"
//             >
//               <span>
//                 <span className="block text-4xl leading-none">＋</span>
//                 {busy ? "Adding…" : "Add photos"}
//               </span>
//             </button>
//           </li>
//         ) : null}
//       </ul>

//       <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => onPick(e.target.files)} />
//       <p className="text-sm font-bold text-ink-soft">
//         {draft.photos.length} of {LIMITS.photos} added. Photos are shrunk on your phone before they upload, so it&apos;s quick.
//       </p>
//       {error ? (
//         <p role="alert" className="rounded-xl border-2 border-pink bg-pink-soft px-3 py-2 text-sm font-bold">
//           {error}
//         </p>
//       ) : null}
//     </div>
//   );
// }

// function LetterStep({ draft, update }: View) {
//   const ideas = letterIdeas(draft.relationship, draft.name);
//   const useIdea = (t: string) => {
//     if (!draft.letter.trim() || window.confirm("Replace what you've written with this idea?")) update({ letter: t });
//   };
//   return (
//     <div className="grid gap-5">
//       <Field label="Your letter" htmlFor="letter">
//         <textarea
//           id="letter"
//           rows={9}
//           maxLength={LIMITS.letter}
//           value={draft.letter}
//           onChange={(e) => update({ letter: e.target.value })}
//           placeholder={`Dear ${draft.name.trim() || "friend"},\n\n…`}
//           className={`${inputClass} resize-y font-hand text-2xl leading-8 font-semibold`}
//         />
//         <div className="mt-1 text-right">
//           <Counter value={draft.letter.length} max={LIMITS.letter} />
//         </div>
//       </Field>
//       <div>
//         <p className="mb-2 font-display text-base font-bold">Stuck? Start from an idea and make it yours:</p>
//         <div className="grid gap-2">
//           {ideas.map((t, i) => (
//             <button
//               key={i}
//               type="button"
//               onClick={() => useIdea(t)}
//               className="rounded-2xl border-[3px] border-ink bg-white p-3 text-left text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-sun-soft"
//             >
//               <span className="line-clamp-2 whitespace-pre-line">{t}</span>
//               <span className="mt-1 block font-display text-sm font-bold text-pink">Use this ➜</span>
//             </button>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// function LookStep({ draft, update }: View) {
//   const palette = paletteOf(draft.palette);
//   const font = fontOf(draft.font);
//   return (
//     <div className="grid gap-7">
//       {/* live mini preview */}
//       <div
//         className="rounded-3xl border-[3px] border-ink p-5 text-center shadow-pop transition-colors"
//         style={{ background: palette.bg }}
//       >
//         <p className="text-sm font-extrabold tracking-widest text-ink/70 uppercase" style={{ fontFamily: font.css }}>
//           Happy Birthday
//         </p>
//         <p
//           className="text-5xl leading-tight font-extrabold drop-shadow-[3px_3px_0_var(--color-ink)]"
//           style={{ fontFamily: font.css, color: palette.main }}
//         >
//           {draft.name.trim() || "Aarav"}
//         </p>
//         <span
//           className="mt-3 inline-block rounded-full border-[3px] border-ink px-5 py-1.5 font-display text-base font-bold"
//           style={{ background: palette.main, color: palette.onMain }}
//         >
//           Let&apos;s party!
//         </span>
//       </div>

//       <Field label="Font">
//         <div className="grid gap-3 sm:grid-cols-3">
//           {FONTS.map((f) => (
//             <button
//               key={f.id}
//               type="button"
//               aria-pressed={draft.font === f.id}
//               onClick={() => update({ font: f.id })}
//               className={`rounded-2xl border-[3px] border-ink p-3 text-center transition hover:-translate-y-0.5 ${
//                 draft.font === f.id ? "bg-sun shadow-pop" : "bg-white shadow-pop-sm"
//               }`}
//             >
//               <span className="block text-2xl leading-tight font-bold" style={{ fontFamily: f.css }}>
//                 {f.sample}
//               </span>
//               <span className="text-sm font-bold text-ink-soft">{f.label}</span>
//             </button>
//           ))}
//         </div>
//       </Field>

//       <Field label="Colours">
//         <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
//           {PALETTES.map((p) => (
//             <button
//               key={p.id}
//               type="button"
//               aria-pressed={draft.palette === p.id}
//               onClick={() => update({ palette: p.id })}
//               className={`rounded-2xl border-[3px] border-ink p-3 transition hover:-translate-y-0.5 ${
//                 draft.palette === p.id ? "bg-sun shadow-pop" : "bg-white shadow-pop-sm"
//               }`}
//             >
//               <span className="mb-2 flex h-9 overflow-hidden rounded-lg border-2 border-ink">
//                 {[p.bg, p.main, p.alt, p.pop].map((c) => (
//                   <span key={c} className="flex-1" style={{ background: c }} />
//                 ))}
//               </span>
//               <span className="text-sm font-bold">{p.label}</span>
//             </button>
//           ))}
//         </div>
//       </Field>

//       <Field label="Music" hint="more songs coming soon">
//         <div className="flex items-center gap-3 rounded-2xl border-[3px] border-ink bg-white p-3 shadow-pop-sm">
//           <span className="grid size-10 place-items-center rounded-full bg-mint-soft text-xl">🎵</span>
//           <div>
//             <p className="font-display text-lg leading-tight font-bold">Default birthday tune</p>
//             <p className="text-sm font-semibold text-ink-soft">You&apos;ll be able to choose from a playlist here.</p>
//           </div>
//         </div>
//       </Field>
//     </div>
//   );
// }

// export function StepView({ id, ...view }: View & { id: StepId }) {
//   switch (id) {
//     case "star":
//       return <StarStep {...view} />;
//     case "you":
//       return <YouStep {...view} />;
//     case "cake":
//       return <CakeStep {...view} />;
//     case "reasons":
//       return <ReasonsStep {...view} />;
//     case "photos":
//       return <PhotosStep {...view} />;
//     case "letter":
//       return <LetterStep {...view} />;
//     case "look":
//       return <LookStep {...view} />;
//   }
// }





"use client";

import { useEffect, useRef, useState } from "react";
import { reasonIdeas, letterIdeas } from "@/lib/birthday/copy";
import {
  FLAVOURS,
  FONTS,
  LIMITS,
  PALETTES,
  RELATIONSHIPS,
  paletteOf,
  fontOf,
  type Draft,
} from "@/lib/birthday/gift";
import { TRACKS } from "@/lib/birthday/assets";
import { stopPreview, togglePreview } from "@/lib/birthday/music";
import { addPhoto, getPhotoBlob, PhotoError, removePhoto } from "@/lib/birthday/photos";
import { Chip, Counter, Field, inputClass } from "./fields";
import type { StepId } from "./steps";

type View = { draft: Draft; update: (patch: Partial<Draft>) => void };

/* -------------------------------------------------------------------------- */

function StarStep({ draft, update }: View) {
  return (
    <div className="grid gap-6">
      <Field label="Their name" htmlFor="name">
        <input
          id="name"
          autoFocus
          autoComplete="off"
          maxLength={LIMITS.name}
          value={draft.name}
          onChange={(e) => update({ name: e.target.value })}
          placeholder="e.g. Aarav"
          className={inputClass}
        />
      </Field>
      <Field label="Turning" hint="their new age" htmlFor="age">
        <input
          id="age"
          inputMode="numeric"
          autoComplete="off"
          maxLength={3}
          value={draft.age}
          onChange={(e) => update({ age: e.target.value.replace(/\D/g, "") })}
          placeholder="e.g. 21"
          className={`${inputClass} max-w-40`}
        />
      </Field>
    </div>
  );
}

function YouStep({ draft, update }: View) {
  return (
    <div className="grid gap-6">
      <Field label="Your name" htmlFor="from">
        <input
          id="from"
          autoFocus
          autoComplete="off"
          maxLength={LIMITS.from}
          value={draft.fromName}
          onChange={(e) => update({ fromName: e.target.value })}
          placeholder="e.g. Riya"
          className={inputClass}
        />
      </Field>
      <Field label={`${draft.name.trim() || "They"} ${draft.name.trim() ? "is" : "are"} your…`} hint="helps us suggest the right words">
        <div className="flex flex-wrap gap-2.5">
          {RELATIONSHIPS.map((r) => (
            <Chip key={r.id} active={draft.relationship === r.id} onClick={() => update({ relationship: r.id })}>
              <span aria-hidden="true">{r.emoji} </span>
              {r.label}
            </Chip>
          ))}
        </div>
      </Field>
    </div>
  );
}

const WISHES = ["May all your dreams come true", "Wishing you a year full of joy", "Here's to your best year yet"];

function CakeStep({ draft, update }: View) {
  return (
    <div className="grid gap-7">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {FLAVOURS.map((f) => {
          const on = draft.flavour === f.id;
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={on}
              onClick={() => update({ flavour: f.id })}
              className={`flex flex-col items-center gap-2 rounded-3xl border-[3px] border-ink p-4 font-display text-lg font-bold transition hover:-translate-y-1 ${
                on ? "bg-sun shadow-pop" : "bg-white shadow-pop-sm"
              }`}
            >
              <svg viewBox="0 0 80 64" className="w-16" aria-hidden="true">
                <rect x="6" y="26" width="68" height="32" rx="10" fill={f.sponge} stroke="var(--color-ink)" strokeWidth="3.5" />
                <path d="M6 34 Q16 46 26 34 Q36 46 46 34 Q56 46 66 34 H74 V32 Q74 26 68 26 H12 Q6 26 6 32Z" fill={f.icing} stroke="var(--color-ink)" strokeWidth="3.5" strokeLinejoin="round" />
                <rect x="36" y="8" width="8" height="20" rx="3" fill="var(--color-pink)" stroke="var(--color-ink)" strokeWidth="3" />
                <path d="M40 8 C35 4 37 -1 40 -5 C43 -1 45 4 40 8Z" fill="#ffb703" stroke="var(--color-ink)" strokeWidth="2.5" />
              </svg>
              {f.label}
            </button>
          );
        })}
      </div>

      <Field label="A wish for them" hint="optional, shown while the candles burn" htmlFor="wish">
        <input
          id="wish"
          maxLength={LIMITS.wish}
          value={draft.wish}
          onChange={(e) => update({ wish: e.target.value })}
          placeholder="e.g. May all your dreams come true"
          className={inputClass}
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {WISHES.map((w) => (
            <Chip key={w} active={draft.wish === w} onClick={() => update({ wish: w })}>
              {w}
            </Chip>
          ))}
        </div>
      </Field>
    </div>
  );
}

function ReasonsStep({ draft, update }: View) {
  const ideas = reasonIdeas(draft.relationship).filter((i) => !draft.reasons.includes(i));
  const setAt = (i: number, v: string) => update({ reasons: draft.reasons.map((r, k) => (k === i ? v : r)) });
  const addIdea = (idea: string) => {
    const slot = draft.reasons.findIndex((r) => !r.trim());
    if (slot >= 0) setAt(slot, idea);
  };
  const full = draft.reasons.every((r) => r.trim());

  return (
    <div className="grid gap-5">
      <ol className="grid gap-3">
        {draft.reasons.map((r, i) => (
          <li key={i} className="flex items-center gap-3">
            <span className="grid size-10 flex-none place-items-center rounded-full border-[3px] border-ink bg-(--color-sun) font-display text-lg font-extrabold">
              {i + 1}
            </span>
            <input
              aria-label={`Reason ${i + 1}`}
              maxLength={LIMITS.reason}
              value={r}
              onChange={(e) => setAt(i, e.target.value)}
              placeholder={i === 0 ? "e.g. You make every day fun" : "Another reason (optional)"}
              className={`${inputClass} py-2.5 text-base`}
            />
          </li>
        ))}
      </ol>
      <div>
        <p className="mb-2 font-display text-base font-bold">Need ideas? Tap one:</p>
        <div className="flex flex-wrap gap-2">
          {ideas.slice(0, 6).map((idea) => (
            <Chip key={idea} disabled={full} onClick={() => addIdea(idea)}>
              + {idea}
            </Chip>
          ))}
        </div>
      </div>
    </div>
  );
}

function PhotosStep({ draft, update }: View) {
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const made = useRef<string[]>([]);

  // show thumbnails for photos saved earlier
  useEffect(() => {
    let alive = true;
    (async () => {
      const next: Record<string, string> = {};
      for (const p of draft.photos) {
        const blob = await getPhotoBlob(p.id);
        if (blob) {
          const url = URL.createObjectURL(blob);
          made.current.push(url);
          next[p.id] = url;
        }
      }
      if (alive) setThumbs(next);
    })();
    return () => {
      alive = false;
      made.current.forEach((u) => URL.revokeObjectURL(u));
      made.current = [];
    };
    // only on first show
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPick = async (files: FileList | null) => {
    if (!files?.length) return;
    setError(null);
    setBusy(true);
    const room = LIMITS.photos - draft.photos.length;
    const added: Draft["photos"] = [];
    const urls: Record<string, string> = {};
    for (const file of Array.from(files).slice(0, room)) {
      try {
        const id = await addPhoto(file);
        const blob = await getPhotoBlob(id);
        if (blob) {
          const url = URL.createObjectURL(blob);
          made.current.push(url);
          urls[id] = url;
        }
        added.push({ id, caption: "" });
      } catch (e) {
        setError(e instanceof PhotoError ? e.message : "Something went wrong with that photo.");
      }
    }
    if (files.length > room) setError(`Classic gifts hold up to ${LIMITS.photos} photos. We added the first ${room}.`);
    setThumbs((t) => ({ ...t, ...urls }));
    update({ photos: [...draft.photos, ...added] });
    setBusy(false);
    if (input.current) input.current.value = "";
  };

  const remove = async (id: string) => {
    await removePhoto(id);
    update({ photos: draft.photos.filter((p) => p.id !== id) });
  };

  const setCaption = (id: string, caption: string) =>
    update({ photos: draft.photos.map((p) => (p.id === id ? { ...p, caption } : p)) });

  const canAdd = draft.photos.length < LIMITS.photos;

  return (
    <div className="grid gap-5">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {draft.photos.map((p, i) => (
          <li key={p.id} className="relative rounded-2xl border-[3px] border-ink bg-white p-2 shadow-pop-sm" style={{ rotate: `${(i % 2 ? 1 : -1) * 1.5}deg` }}>
            {thumbs[p.id] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumbs[p.id]} alt="" className="aspect-square w-full rounded-lg object-cover" />
            ) : (
              <div className="grid aspect-square w-full place-items-center rounded-lg bg-cream-deep text-sm font-bold text-ink-soft">
                Loading…
              </div>
            )}
            <input
              aria-label={`Caption for photo ${i + 1}`}
              maxLength={LIMITS.caption}
              value={p.caption}
              onChange={(e) => setCaption(p.id, e.target.value)}
              placeholder="Add a caption"
              className="mt-2 w-full rounded-lg border-2 border-ink/20 px-2 py-1 font-hand text-xl outline-none focus:border-grape"
            />
            <button
              type="button"
              aria-label={`Remove photo ${i + 1}`}
              onClick={() => remove(p.id)}
              className="absolute -top-3 -right-3 grid size-8 place-items-center rounded-full border-[3px] border-ink bg-pink text-white shadow-pop-sm"
            >
              ✕
            </button>
          </li>
        ))}

        {canAdd ? (
          <li>
            <button
              type="button"
              disabled={busy}
              onClick={() => input.current?.click()}
              className="grid aspect-square w-full place-items-center rounded-2xl border-[3px] border-dashed border-ink bg-white/70 p-2 text-center font-display text-lg font-bold transition hover:-translate-y-0.5 hover:bg-sun-soft disabled:opacity-60"
            >
              <span>
                <span className="block text-4xl leading-none">＋</span>
                {busy ? "Adding…" : "Add photos"}
              </span>
            </button>
          </li>
        ) : null}
      </ul>

      <input ref={input} type="file" accept="image/*" multiple hidden onChange={(e) => onPick(e.target.files)} />
      <p className="text-sm font-bold text-ink-soft">
        {draft.photos.length} of {LIMITS.photos} added. Photos are shrunk on your phone before they upload, so it&apos;s quick.
      </p>
      {error ? (
        <p role="alert" className="rounded-xl border-2 border-pink bg-pink-soft px-3 py-2 text-sm font-bold">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function LetterStep({ draft, update }: View) {
  const ideas = letterIdeas(draft.relationship, draft.name);
  const useIdea = (t: string) => {
    if (!draft.letter.trim() || window.confirm("Replace what you've written with this idea?")) update({ letter: t });
  };
  return (
    <div className="grid gap-5">
      <Field label="Your letter" htmlFor="letter">
        <textarea
          id="letter"
          rows={9}
          maxLength={LIMITS.letter}
          value={draft.letter}
          onChange={(e) => update({ letter: e.target.value })}
          placeholder={`Dear ${draft.name.trim() || "friend"},\n\n…`}
          className={`${inputClass} resize-y font-hand text-2xl leading-8 font-semibold`}
        />
        <div className="mt-1 text-right">
          <Counter value={draft.letter.length} max={LIMITS.letter} />
        </div>
      </Field>
      <div>
        <p className="mb-2 font-display text-base font-bold">Stuck? Start from an idea and make it yours:</p>
        <div className="grid gap-2">
          {ideas.map((t, i) => (
            <button
              key={i}
              type="button"
              onClick={() => useIdea(t)}
              className="rounded-2xl border-[3px] border-ink bg-white p-3 text-left text-sm font-semibold transition hover:-translate-y-0.5 hover:bg-sun-soft"
            >
              <span className="line-clamp-2 whitespace-pre-line">{t}</span>
              <span className="mt-1 block font-display text-sm font-bold text-pink">Use this ➜</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function LookStep({ draft, update }: View) {
  const [playing, setPlaying] = useState<string | null>(null);
  useEffect(() => stopPreview, []);
  const palette = paletteOf(draft.palette);
  const font = fontOf(draft.font);
  return (
    <div className="grid gap-7">
      {/* live mini preview */}
      <div
        className="rounded-3xl border-[3px] border-ink p-5 text-center shadow-pop transition-colors"
        style={{ background: palette.bg }}
      >
        <p className="text-sm font-extrabold tracking-widest text-ink/70 uppercase" style={{ fontFamily: font.css }}>
          Happy Birthday
        </p>
        <p
          className="text-5xl leading-tight font-extrabold drop-shadow-[3px_3px_0_var(--color-ink)]"
          style={{ fontFamily: font.css, color: palette.main }}
        >
          {draft.name.trim() || "Aarav"}
        </p>
        <span
          className="mt-3 inline-block rounded-full border-[3px] border-ink px-5 py-1.5 font-display text-base font-bold"
          style={{ background: palette.main, color: palette.onMain }}
        >
          Let&apos;s party!
        </span>
      </div>

      <Field label="Font">
        <div className="grid gap-3 sm:grid-cols-3">
          {FONTS.map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={draft.font === f.id}
              onClick={() => update({ font: f.id })}
              className={`rounded-2xl border-[3px] border-ink p-3 text-center transition hover:-translate-y-0.5 ${
                draft.font === f.id ? "bg-sun shadow-pop" : "bg-white shadow-pop-sm"
              }`}
            >
              <span className="block text-2xl leading-tight font-bold" style={{ fontFamily: f.css }}>
                {f.sample}
              </span>
              <span className="text-sm font-bold text-ink-soft">{f.label}</span>
            </button>
          ))}
        </div>
      </Field>

      <Field label="Colours">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {PALETTES.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={draft.palette === p.id}
              onClick={() => update({ palette: p.id })}
              className={`rounded-2xl border-[3px] border-ink p-3 transition hover:-translate-y-0.5 ${
                draft.palette === p.id ? "bg-sun shadow-pop" : "bg-white shadow-pop-sm"
              }`}
            >
              <span className="mb-2 flex h-9 overflow-hidden rounded-lg border-2 border-ink">
                {[p.bg, p.main, p.alt, p.pop].map((c) => (
                  <span key={c} className="flex-1" style={{ background: c }} />
                ))}
              </span>
              <span className="text-sm font-bold">{p.label}</span>
            </button>
          ))}
        </div>
      </Field>

      <Field label="Music" hint={TRACKS.length > 1 ? undefined : "more songs coming soon"}>
        <div className="grid gap-3">
          {TRACKS.map((t) => {
            const chosen = (draft.song ?? TRACKS[0].id) === t.id;
            return (
              <div
                key={t.id}
                className={`flex items-center gap-3 rounded-2xl border-[3px] border-ink p-3 transition ${chosen ? "bg-sun shadow-pop-sm" : "bg-white"}`}
              >
                <button
                  type="button"
                  aria-label={playing === t.id ? `Stop ${t.name}` : `Play ${t.name}`}
                  onClick={() => setPlaying(togglePreview(t.id, () => setPlaying(null)) ? t.id : null)}
                  className="grid size-11 flex-none place-items-center rounded-full border-[3px] border-ink bg-white text-lg shadow-pop-sm"
                >
                  {playing === t.id ? "■" : "▶"}
                </button>
                <button type="button" onClick={() => update({ song: t.id })} className="flex-1 text-left" aria-pressed={chosen}>
                  <span className="block font-display text-lg leading-tight font-bold">{t.name}</span>
                  <span className="text-sm font-semibold text-ink-soft">{chosen ? "Selected" : "Tap to choose"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </Field>
    </div>
  );
}

export function StepView({ id, ...view }: View & { id: StepId }) {
  switch (id) {
    case "star":
      return <StarStep {...view} />;
    case "you":
      return <YouStep {...view} />;
    case "cake":
      return <CakeStep {...view} />;
    case "reasons":
      return <ReasonsStep {...view} />;
    case "photos":
      return <PhotosStep {...view} />;
    case "letter":
      return <LetterStep {...view} />;
    case "look":
      return <LookStep {...view} />;
  }
}