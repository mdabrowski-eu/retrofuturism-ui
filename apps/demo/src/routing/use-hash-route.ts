import { useSyncExternalStore } from "react";

export type AppPage = "dashboard" | "components";

export interface AppRoute {
  page: AppPage;
  sectionId?: string;
}

export const PAGE_HREFS: Record<AppPage, string> = {
  dashboard: "#/",
  components: "#/components",
};

export function componentSectionHref(sectionId: string): string {
  return `${PAGE_HREFS.components}/${sectionId}`;
}

export function sectionElementId(sectionId: string): string {
  return `section-${sectionId}`;
}

function parseHash(hash: string): AppRoute {
  const [pageSegment, sectionId] = hash.replace(/^#\/?/, "").split("/");
  if (pageSegment === "components") return { page: "components", sectionId: sectionId || undefined };
  return { page: "dashboard" };
}

function subscribeToHashChanges(onHashChange: () => void): () => void {
  window.addEventListener("hashchange", onHashChange);
  return () => window.removeEventListener("hashchange", onHashChange);
}

export function useHashRoute(): AppRoute {
  const hash = useSyncExternalStore(subscribeToHashChanges, () => window.location.hash, () => "");
  return parseHash(hash);
}
