"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Pixi needs the browser: load the scene on the client only.
const Scene = dynamic(() => import("./Scene/Scene"), {
  ssr: false,
  loading: () => <p className="scene-loading">The flock is on its way…</p>,
});

export default function Game() {
  const reduced = useReducedMotion();
  const [sheepCount, setSheepCount] = useState(40);
  const [fleeRadius, setFleeRadius] = useState(140);
  const [userPaused, setUserPaused] = useState<boolean | null>(null);
  const [run, setRun] = useState(0);

  // Until the user chooses, respect prefers-reduced-motion.
  const paused = userPaused ?? reduced;

  return (
    <>
      <Scene
        key={run} // changing the key resets the scene
        sheepCount={sheepCount}
        fleeRadius={fleeRadius}
        paused={paused}
      />

      <section className="controls" aria-label="Animation settings">
        <label>
          Sheep: {sheepCount}
          <input
            type="range" min={5} max={120} value={sheepCount}
            onChange={(e) => setSheepCount(Number(e.target.value))}
          />
        </label>
        <label>
          Flee distance: {fleeRadius}
          <input
            type="range" min={40} max={300} value={fleeRadius}
            onChange={(e) => setFleeRadius(Number(e.target.value))}
          />
        </label>
        <button type="button" onClick={() => setUserPaused(!paused)}>
          {paused ? "Resume" : "Pause"}
        </button>
        <button type="button" onClick={() => setRun((r) => r + 1)}>
          Gather again
        </button>
      </section>
    </>
  );
}
