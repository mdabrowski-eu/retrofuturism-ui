import { useCallback, useEffect, useRef } from "react";
import { useElementSize } from "./use-element-size";
import { useFrameLoop } from "./use-frame-loop";
import { useLatestRef } from "./use-latest-ref";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

export interface CanvasFrame {
  context: CanvasRenderingContext2D;
  width: number;
  height: number;
  elapsedSeconds: number;
  /** The canvas' resolved CSS `color`, so drawings follow the active theme and tone. */
  color: string;
  isGlowEnabled: boolean;
}

export type CanvasDrawFunction = (frame: CanvasFrame) => void;

function prepareCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const pixelRatio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  canvas.getContext("2d")?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
}

/**
 * Sizes a canvas to its CSS box (HiDPI aware) and redraws it every frame.
 * With reduced motion it draws a single still frame whenever size or `draw` changes.
 */
export function useCanvasRenderer(draw: CanvasDrawFunction) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { width, height } = useElementSize(canvasRef);
  const drawRef = useLatestRef(draw);
  const isAnimated = !usePrefersReducedMotion();

  const renderFrame = useCallback(
    (elapsedSeconds: number) => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d");
      if (!canvas || !context || canvas.width === 0) return;
      const isGlowEnabled = !canvas.closest('[data-crt-glow="off"]');
      const frameSize = { width: canvas.clientWidth, height: canvas.clientHeight };
      drawRef.current({ context, ...frameSize, elapsedSeconds, color: getComputedStyle(canvas).color, isGlowEnabled });
    },
    [drawRef],
  );

  useEffect(() => {
    if (canvasRef.current && width > 0 && height > 0) prepareCanvas(canvasRef.current, width, height);
    renderFrame(0);
  }, [width, height, renderFrame]);

  useEffect(() => {
    if (!isAnimated) renderFrame(0);
  }, [draw, isAnimated, renderFrame]);

  useFrameLoop(renderFrame, isAnimated);
  return canvasRef;
}
