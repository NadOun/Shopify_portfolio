"use client";

/**
 * CommerceCanvas — React mount point for the signature Commerce Intelligence
 * Network. All heavy lifting lives in the framework-agnostic engine
 * (./commerce/CommerceNetwork); this component only owns the <canvas> element
 * and the engine's lifecycle.
 *
 * The canvas is fixed, full-screen and pointer-events-none so it sits behind
 * the whole site while still receiving window-level mouse/scroll input.
 */

import { useEffect, useRef } from "react";
import { CommerceNetwork } from "./commerce/CommerceNetwork";

export default function CommerceCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const engine = new CommerceNetwork(canvas);
    engine.start();
    return () => engine.destroy();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full"
    />
  );
}
