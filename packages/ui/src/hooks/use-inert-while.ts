import { useEffect, useRef } from "react";

/** Sets the DOM `inert` property directly; React 18 drops `inert` as a JSX attribute. */
export function useInertWhile<Element extends HTMLElement = HTMLDivElement>(isInert: boolean) {
  const elementRef = useRef<Element>(null);
  useEffect(() => {
    if (elementRef.current) elementRef.current.inert = isInert;
  }, [isInert]);
  return elementRef;
}
