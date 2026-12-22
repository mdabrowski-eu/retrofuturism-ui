import { useRef, type RefObject } from "react";
import { useIsomorphicLayoutEffect } from "./use-isomorphic-layout-effect";

/** Keeps a ref pointing at the latest value so long-lived callbacks never go stale. */
export function useLatestRef<Value>(value: Value): RefObject<Value> {
  const latestValueRef = useRef(value);
  useIsomorphicLayoutEffect(() => {
    latestValueRef.current = value;
  });
  return latestValueRef;
}
