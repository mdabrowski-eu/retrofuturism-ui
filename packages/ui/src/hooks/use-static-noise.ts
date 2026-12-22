import { useEffect, useRef } from "react";
import { fillStaticNoise, parseRgbColor } from "../lib/static-noise";
import { useFrameLoop } from "./use-frame-loop";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

function paintNoise(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const image = context.createImageData(canvas.width, canvas.height);
  fillStaticNoise(image.data, parseRgbColor(getComputedStyle(canvas).color));
  context.putImageData(image, 0, 0);
}

/** Repaints a canvas with TV static `framesPerSecond` times a second; a single still frame under reduced motion. */
export function useStaticNoise(framesPerSecond: number) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const lastPaintedFrameRef = useRef(-1);
  const isAnimated = !usePrefersReducedMotion();

  useEffect(() => {
    if (canvasRef.current) paintNoise(canvasRef.current);
  }, []);

  useFrameLoop((elapsedSeconds) => {
    const frameNumber = Math.floor(elapsedSeconds * framesPerSecond);
    if (frameNumber === lastPaintedFrameRef.current || !canvasRef.current) return;
    lastPaintedFrameRef.current = frameNumber;
    paintNoise(canvasRef.current);
  }, isAnimated);

  return canvasRef;
}
