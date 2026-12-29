"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { CAKE3D } from "@/lib/birthday/assets";
import { CakeScene } from "./CakeScene";
import { CakeStage } from "./CakeStage";
import type { SceneProps } from "../ui";

// the three.js code is only downloaded when a gift actually uses the 3D cake
const Cake3D = dynamic(() => import("../Cake3D").then((m) => m.Cake3D), { ssr: false });

/** Start downloading the 3D code and model early (called while the gift begins). */
export function prefetchCake3D() {
  void import("../Cake3D");
  void fetch(CAKE3D.model).catch(() => {});
}

/**
 * The 3D version of the cake scene. Same flow as the 2D one (it uses the same
 * CakeStage); if the model can't load or there is no WebGL, it quietly shows
 * the 2D cake instead.
 */
export function CakeScene3D(props: SceneProps) {
  const [failed, setFailed] = useState(false);
  const age = props.gift.star.age;
  if (failed) return <CakeScene {...props} />;

  return (
    <CakeStage
      scene={props}
      boxClass="h-[min(46vh,380px)] w-[min(98%,430px)]"
      strikeFrac={0.55}
      note={`${age} years of joy`}
      cake={({ stage, lit }) => (
        <>
          <Cake3D age={age} lit={lit} out={stage === "out"} onFail={() => setFailed(true)} />
          {age > CAKE3D.maxCandles ? (
            <span className="pointer-events-none absolute top-1 left-1 -rotate-6 rounded-full border-[3px] border-ink bg-(--p-alt) px-3 py-0.5 font-display text-lg font-extrabold shadow-pop-sm">
              Turning {age}
            </span>
          ) : null}
        </>
      )}
    />
  );
}
