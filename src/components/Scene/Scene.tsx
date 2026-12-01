"use client";

import "./pixiSetup";
import { Application } from "@pixi/react";
import { useRef } from "react";
import { Vec2 } from "@/lib/boids/types";
import World from "../World";

export interface SceneProps {
  sheepCount: number;
  fleeRadius: number;
  paused: boolean;
}

export default function Scene({ sheepCount, fleeRadius, paused }: SceneProps) {
  const container = useRef<HTMLDivElement>(null);
  const pointer = useRef<Vec2>({ x: -1, y: -1 });

  const track = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
  };

  return (
    <div
      ref={container}
      className="scene"
      role="img"
      aria-label="A sheepdog gathers a flock of sheep. Move the pointer to guide the dog."
      onPointerMove={track}
      onPointerDown={track}
    >
      <Application resizeTo={container} background="#86a460" antialias>
        <World
          count={sheepCount}
          fleeRadius={fleeRadius}
          paused={paused}
          pointer={pointer}
        />
      </Application>
    </div>
  );
}
