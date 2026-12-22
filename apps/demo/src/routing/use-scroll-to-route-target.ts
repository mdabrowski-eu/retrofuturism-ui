import { useEffect } from "react";
import { sectionElementId, type AppRoute } from "./use-hash-route";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function useScrollToRouteTarget({ page, sectionId }: AppRoute) {
  useEffect(() => {
    const targetElement = sectionId ? document.getElementById(sectionElementId(sectionId)) : null;
    if (!targetElement) {
      window.scrollTo({ top: 0 });
      return;
    }
    const prefersReducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
    targetElement.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "start" });
  }, [page, sectionId]);
}
