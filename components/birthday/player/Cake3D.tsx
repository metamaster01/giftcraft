"use client";

import { Component, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, useGLTF, useProgress } from "@react-three/drei";
import { CAKE3D, TEXTURES } from "@/lib/birthday/assets";

/**
 * The 3D cake. Everything three.js lives in this one file, and it is only
 * downloaded when a gift uses the 3D cake.
 *
 * What it does with your cake.glb:
 *  - scales and centres it automatically, so any model fits the frame
 *  - hides any flames the model has (we draw our own, so they can be lit)
 *  - if the model has candles (nodes with "candle" in their name) it puts a
 *    flame on each one; if not, it adds stick candles on top
 *  - sits it on a table using your textures (texture-1 = table, texture-3 = cloth)
 */

/* ---------------------------------------------------------------------- */
/* Helpers                                                                 */
/* ---------------------------------------------------------------------- */

const EXTENSIONS = ["webp", "jpg", "png", "jpeg"];

/** Loads /textures/name.(webp|jpg|png|jpeg), whichever exists. Null until loaded. */
function useTextureFile(base: string, repeat = 1) {
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  useEffect(() => {
    let dead = false;
    (async () => {
      const loader = new THREE.TextureLoader();
      for (const ext of EXTENSIONS) {
        try {
          const t = await loader.loadAsync(`${base}.${ext}`);
          if (dead) return;
          t.colorSpace = THREE.SRGBColorSpace;
          t.wrapS = t.wrapT = THREE.RepeatWrapping;
          t.repeat.set(repeat, repeat);
          t.anisotropy = 4;
          setTex(t);
          return;
        } catch {
          /* try the next extension */
        }
      }
    })();
    return () => {
      dead = true;
    };
  }, [base, repeat]);
  return tex;
}

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(255,226,140,0.95)");
  grad.addColorStop(0.4, "rgba(255,176,60,0.35)");
  grad.addColorStop(1, "rgba(255,160,40,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const CANDLE_COLORS = ["#ff4d8d", "#4cc9f0", "#ffc93c", "#06d6a0", "#ffffff", "#ff8a3d", "#7b4dff", "#ff8fb8"];

/* ---------------------------------------------------------------------- */
/* One flame (with its glow and the smoke it leaves when blown out)        */
/* ---------------------------------------------------------------------- */

function Flame({ pos, index, lit, out, glow }: { pos: THREE.Vector3; index: number; lit: boolean; out: boolean; glow: THREE.Texture }) {
  const flame = useRef<THREE.Group>(null);
  const smoke = useRef<(THREE.Mesh | null)[]>([]);
  const grow = useRef(0);
  const smokeT = useRef(0);

  useFrame((state, dt) => {
    const target = lit && !out ? 1 : 0;
    grow.current += (target - grow.current) * Math.min(1, dt * 9);
    const wobble = 1 + Math.sin(state.clock.elapsedTime * 17 + index * 2.1) * 0.09;
    if (flame.current) {
      flame.current.scale.set(grow.current / wobble, grow.current * wobble, grow.current);
      flame.current.visible = grow.current > 0.02;
    }
    if (out) {
      smokeT.current += dt;
      smoke.current.forEach((m, i) => {
        if (!m) return;
        const t = Math.max(0, smokeT.current - i * 0.14 - index * 0.03);
        m.visible = t > 0 && t < 1.4;
        m.position.set((i - 1) * 0.035, t * 0.42, 0);
        m.scale.setScalar(0.035 + t * 0.1);
        (m.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.4 - t * 0.3);
      });
    }
  });

  return (
    <group position={pos}>
      <group ref={flame} visible={false}>
        <mesh position={[0, 0.075, 0]} scale={[0.55, 1.25, 0.55]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#ffae1a" />
        </mesh>
        <mesh position={[0, 0.055, 0]} scale={[0.5, 1, 0.5]}>
          <sphereGeometry args={[0.035, 12, 12]} />
          <meshBasicMaterial color="#fff2a8" />
        </mesh>
        <sprite position={[0, 0.08, 0]} scale={[0.5, 0.5, 0.5]}>
          <spriteMaterial map={glow} blending={THREE.AdditiveBlending} transparent depthWrite={false} />
        </sprite>
      </group>
      {[0, 1, 2].map((i) => (
        <mesh
          key={i}
          ref={(el) => {
            smoke.current[i] = el;
          }}
          visible={false}
        >
          <sphereGeometry args={[1, 10, 10]} />
          <meshBasicMaterial color="#6b5b7a" transparent opacity={0} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------------------------------------------------------------- */
/* The cake and everything on the table                                    */
/* ---------------------------------------------------------------------- */

function CakeModel({ age, lit, out, onReady }: { age: number; lit: boolean; out: boolean; onReady: () => void }) {
  const gltf = useGLTF(CAKE3D.model);
  const tableTex = useTextureFile(TEXTURES.table, 2);
  const clothTex = useTextureFile(TEXTURES.cloth, 1);
  const glow = useMemo(makeGlowTexture, []);
  const spin = useRef<THREE.Group>(null);
  const [flames, setFlames] = useState<THREE.Vector3[]>([]);
  const [sticks, setSticks] = useState<THREE.Vector3[]>([]);
  const reduced = useMemo(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches, []);

  // measure and tidy the model once
  const model = useMemo(() => {
    const scene = gltf.scene.clone(true);
    scene.updateMatrixWorld(true);
    const nameFlame = new RegExp(CAKE3D.flameNames, "i");
    const nameCandle = new RegExp(CAKE3D.candleNames, "i");

    // 1. flames baked into the model: hide them, we draw our own
    scene.traverse((o) => {
      if (nameFlame.test(o.name)) o.visible = false;
    });

    // 2. candles found by name
    const candles: THREE.Object3D[] = [];
    scene.traverse((o) => {
      if (!nameCandle.test(o.name) || nameFlame.test(o.name)) return;
      let p = o.parent;
      while (p) {
        if (candles.includes(p)) return; // a child of a candle we already have
        p = p.parent;
      }
      candles.push(o);
    });

    // 3. no luck with names: look at the shapes instead. Candles are thin, tall
    //    meshes standing in the upper half of the model; a flame is a tiny mesh
    //    sitting right on top of one.
    const whole = new THREE.Box3().setFromObject(scene);
    const W = whole.getSize(new THREE.Vector3());
    const widest = Math.max(W.x, W.z, 1e-4);
    const rows: string[] = [];
    if (!candles.length && CAKE3D.findCandlesByShape) {
      const meshes: { o: THREE.Object3D; b: THREE.Box3; s: THREE.Vector3 }[] = [];
      scene.traverse((o) => {
        if (!(o as THREE.Mesh).isMesh || !o.visible) return;
        const b = new THREE.Box3().setFromObject(o);
        const s = b.getSize(new THREE.Vector3());
        meshes.push({ o, b, s });
        rows.push(`${o.name || "(no name)"}  ${s.x.toFixed(2)} x ${s.y.toFixed(2)} x ${s.z.toFixed(2)}`);
      });
      const thin = meshes.filter(({ b, s }) => {
        const girth = Math.max(s.x, s.z);
        return girth < 0.08 * widest && s.y > 1.4 * girth && s.y < 0.5 * W.y && b.min.y > whole.min.y + 0.3 * W.y;
      });
      if (thin.length >= 2) {
        candles.push(...thin.map((t) => t.o));
        // tiny meshes on top of a candle are its flame
        for (const m of meshes) {
          if (candles.includes(m.o)) continue;
          const tiny = Math.max(m.s.x, m.s.y, m.s.z) < 0.06 * widest;
          if (!tiny) continue;
          const c = m.b.getCenter(new THREE.Vector3());
          const onTop = thin.some(
            (t) =>
              Math.abs(c.x - (t.b.min.x + t.b.max.x) / 2) < 0.04 * widest &&
              Math.abs(c.z - (t.b.min.z + t.b.max.z) / 2) < 0.04 * widest &&
              m.b.min.y > t.b.max.y - 0.35 * t.s.y,
          );
          if (onTop) m.o.visible = false;
        }
      }
    }
    if (rows.length) console.info("[cake3d] meshes in the model (name, size):\n" + rows.slice(0, 60).join("\n"));
    const box = new THREE.Box3().setFromObject(scene);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const k = Math.min(2.3 / Math.max(size.x, size.z, 1e-4), 2.4 / Math.max(size.y, 1e-4)) * CAKE3D.scale;
    return {
      scene,
      candles,
      k,
      offset: new THREE.Vector3(-center.x * k, -box.min.y * k + CAKE3D.lift, -center.z * k),
      topY: size.y * k + CAKE3D.lift,
      radius: 0.3 * Math.min(size.x, size.z) * k,
    };
  }, [gltf]);

  // work out where the flames go, in the spinning group's own coordinates
  useLayoutEffect(() => {
    const g = spin.current;
    if (!g) return;
    g.rotation.y = 0;
    g.updateWorldMatrix(true, true);
    if (model.candles.length) {
      const tops = model.candles.map((o) => {
        const b = new THREE.Box3().setFromObject(o);
        return g.worldToLocal(new THREE.Vector3((b.min.x + b.max.x) / 2, b.max.y + 0.02, (b.min.z + b.max.z) / 2));
      });
      console.info(`[cake3d] the model has ${tops.length} candle(s); lighting those`);
      setSticks([]);
      setFlames(tops);
    } else {
      const n = Math.max(1, Math.min(age, CAKE3D.maxCandles));
      const base = Array.from({ length: n }, (_, i) => {
        if (n === 1) return new THREE.Vector3(0, model.topY, 0);
        const a = (i / n) * Math.PI * 2;
        return new THREE.Vector3(Math.cos(a) * model.radius, model.topY, Math.sin(a) * model.radius);
      });
      setSticks(base);
      setFlames(base.map((v) => v.clone().add(new THREE.Vector3(0, 0.38, 0))));
    }
    onReady();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [model, age]);

  useFrame((_, dt) => {
    if (spin.current && !reduced) spin.current.rotation.y += dt * 0.3;
  });

  return (
    <>
      {/* table */}
      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[1.7, 1.7, 0.12, 64]} />
        <meshStandardMaterial map={tableTex ?? undefined} color={tableTex ? "#ffffff" : "#d9b98c"} roughness={0.85} />
      </mesh>
      {clothTex ? (
        <mesh position={[0, 0.004, 0]} rotation-x={-Math.PI / 2}>
          <circleGeometry args={[1.4, 64]} />
          <meshStandardMaterial map={clothTex} roughness={1} />
        </mesh>
      ) : null}

      <group ref={spin}>
        <group position={model.offset} scale={model.k} rotation-y={(CAKE3D.rotateY * Math.PI) / 180}>
          <primitive object={model.scene} />
        </group>

        {sticks.map((p, i) => (
          <group key={i} position={p}>
            <mesh position={[0, 0.18, 0]}>
              <cylinderGeometry args={[0.032, 0.032, 0.36, 12]} />
              <meshStandardMaterial color={CANDLE_COLORS[i % CANDLE_COLORS.length]} roughness={0.6} />
            </mesh>
            <mesh position={[0, 0.37, 0]}>
              <cylinderGeometry args={[0.005, 0.005, 0.04, 6]} />
              <meshStandardMaterial color="#2b1055" />
            </mesh>
          </group>
        ))}

        {flames.map((p, i) => (
          <Flame key={i} pos={p} index={i} lit={lit} out={out} glow={glow} />
        ))}
      </group>

      {/* the warm light the flames throw on the cake */}
      <WarmLight lit={lit && !out} y={model.topY + 0.5} />
      <ContactShadows position={[0, 0.01, 0]} opacity={0.35} scale={6} blur={2.4} far={2} />
    </>
  );
}

function WarmLight({ lit, y }: { lit: boolean; y: number }) {
  const light = useRef<THREE.PointLight>(null);
  useFrame((state, dt) => {
    if (!light.current) return;
    const flick = 1 + Math.sin(state.clock.elapsedTime * 13) * 0.08;
    const target = lit ? 2.4 * flick : 0;
    light.current.intensity += (target - light.current.intensity) * Math.min(1, dt * 6);
  });
  return <pointLight ref={light} position={[0, y, 0]} color="#ffb870" intensity={0} distance={4} decay={2} />;
}

/* ---------------------------------------------------------------------- */
/* Wrapper: canvas, loading text, error handling                           */
/* ---------------------------------------------------------------------- */

class Boundary extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(error: unknown) {
    console.warn("[cake3d] could not show the 3D cake, using the 2D one", error);
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function Loading({ done }: { done: boolean }) {
  const { progress } = useProgress();
  if (done) return null;
  return (
    <div className="absolute inset-0 grid place-items-center text-center">
      <p className="font-display text-xl font-bold text-ink/70">
        Baking the cake… {Math.round(progress)}%
      </p>
    </div>
  );
}

export function Cake3D({
  age,
  lit,
  out,
  onFail,
}: {
  age: number;
  lit: boolean;
  out: boolean;
  onFail: () => void;
}) {
  const [ready, setReady] = useState(false);

  // no WebGL (very old phones, some in-app browsers): use the 2D cake
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      if (!(c.getContext("webgl2") || c.getContext("webgl"))) onFail();
    } catch {
      onFail();
    }
    // a model that never finishes loading should not block the gift
    const t = setTimeout(() => {
      if (!readyRef.current) onFail();
    }, 25000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const readyRef = useRef(false);
  readyRef.current = ready;

  return (
    <div className="absolute inset-0">
      <Boundary onFail={onFail}>
        <Canvas
          flat
          dpr={[1, 1.75]}
          camera={{ position: [0, 2.5, 6.4], fov: 38 }}
          gl={{ alpha: true, antialias: true }}
          onCreated={({ camera }) => camera.lookAt(0, 0.8, 0)}
          style={{ touchAction: "manipulation" }}
        >
          <ambientLight intensity={0.7} />
          <hemisphereLight args={["#ffffff", "#ffd9e8", 0.6]} />
          <directionalLight position={[3, 5, 4]} intensity={1.4} />
          <Suspense fallback={null}>
            <CakeModel age={age} lit={lit} out={out} onReady={() => setReady(true)} />
          </Suspense>
        </Canvas>
      </Boundary>
      <Loading done={ready} />
    </div>
  );
}
