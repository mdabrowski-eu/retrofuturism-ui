import { AsciiSpinner, CRTProvider, ThemeProvider, ToasterProvider, TooltipProvider } from "@michal.dabrowski/retrofuturism-ui";
import { lazy, Suspense } from "react";
import { MissionControlDashboard } from "./dashboard/mission-control-dashboard";
import { useHashRoute, type AppRoute } from "./routing/use-hash-route";
import { useScrollToRouteTarget } from "./routing/use-scroll-to-route-target";

const ComponentGalleryPage = lazy(() =>
  import("./gallery/component-gallery-page").then((module) => ({ default: module.ComponentGalleryPage })),
);

export function App() {
  return (
    <ThemeProvider defaultTheme="phosphor">
      <CRTProvider defaultEffects={{ scanlines: true, vignette: true, flicker: true, glow: true }}>
        <TooltipProvider delayDuration={150}>
          <ToasterProvider>
            <RoutedPage />
          </ToasterProvider>
        </TooltipProvider>
      </CRTProvider>
    </ThemeProvider>
  );
}

function RoutedPage() {
  const route = useHashRoute();
  return (
    <Suspense fallback={<PageLoadingIndicator />}>
      <ScrolledPage route={route} />
    </Suspense>
  );
}

function PageLoadingIndicator() {
  return (
    <div className="grid min-h-screen place-content-center">
      <AsciiSpinner variant="blocks" label="Loading field manual" showLabel />
    </div>
  );
}

/** Scrolls only after the (possibly lazy) page has mounted, so deep links find their section. */
function ScrolledPage({ route }: { route: AppRoute }) {
  useScrollToRouteTarget(route);
  return renderPage(route);
}

function renderPage(route: AppRoute) {
  switch (route.page) {
    case "dashboard":
      return <MissionControlDashboard />;
    case "components":
      return <ComponentGalleryPage focusedSectionId={route.sectionId} />;
    default: {
      const unhandledPage: never = route.page;
      throw new Error(`Unhandled page: ${String(unhandledPage)}`);
    }
  }
}
