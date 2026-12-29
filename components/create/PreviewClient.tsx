"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Player } from "@/components/birthday/player/Player";
import { useDraft } from "@/lib/birthday/draft";
import { toGift, type Gift } from "@/lib/birthday/gift";
import { loadPhotoUrls } from "@/lib/birthday/photos";
import { PLANS } from "@/lib/site";
import { CreateHeader } from "./CreateHeader";

/** Plays the gift exactly as the receiver will see it, from the saved draft. */
export function PreviewClient() {
  const router = useRouter();
  const { draft, ready } = useDraft();
  const [state, setState] = useState<
    | { kind: "loading" }
    | { kind: "missing"; problems: string[] }
    | { kind: "ready"; gift: Gift; photos: Record<string, string>; run: number }
  >({ kind: "loading" });

  useEffect(() => {
    if (!ready) return;
    const result = toGift(draft);
    if (!result.ok) {
      setState({ kind: "missing", problems: result.problems });
      return;
    }
    let revoke = () => {};
    let alive = true;
    loadPhotoUrls(result.gift.photos.map((p) => p.id)).then(({ urls, revoke: r }) => {
      revoke = r;
      if (alive) setState({ kind: "ready", gift: result.gift, photos: urls, run: Date.now() });
    });
    return () => {
      alive = false;
      revoke();
    };
    // the draft is read once when the page opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  if (state.kind === "loading") {
    return <div className="grid min-h-dvh place-items-center bg-cream font-display text-2xl font-bold">Getting your gift ready…</div>;
  }

  if (state.kind === "missing") {
    return (
      <>
        <CreateHeader />
        <main className="mx-auto max-w-xl px-4 py-20 text-center">
          <h1 className="text-4xl font-extrabold">Let&apos;s finish a couple of things first</h1>
          <p className="mt-3 text-lg text-ink-soft">We need the birthday star&apos;s name and age, and your name, before we can show the preview.</p>
          <Link href="/create/birthday/make" className="btn btn-pink mt-8">
            Back to the questions
          </Link>
        </main>
      </>
    );
  }

  return (
    <div className="dots flex h-dvh flex-col bg-cream sm:h-auto sm:min-h-dvh">
      <div className="mx-auto flex min-h-0 w-full max-w-5xl flex-1 flex-col items-center sm:flex-none sm:gap-4 sm:px-4 sm:py-4">
        <div className="min-h-0 w-full flex-1 sm:flex-none">
          <Player
            key={state.run}
            gift={state.gift}
            photos={state.photos}
            mode="preview"
            onBack={() => router.push("/create/birthday/make")}
          />
        </div>
        <div className="w-full max-w-[460px] flex-none px-3 py-2 sm:px-0 sm:pb-8">
          <div className="card-pop flex items-center justify-between gap-3 p-3">
            <p className="font-display text-lg leading-tight font-bold">
              Happy with it?
              <span className="block text-sm font-semibold text-ink-soft">Pay once, get your link, share it anywhere.</span>
            </p>
            <button
              type="button"
              disabled
              title="Payment is the next thing we build"
              className="btn btn-sm cursor-not-allowed bg-sun opacity-60 shadow-none"
            >
              Pay ₹{PLANS[0].price}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
