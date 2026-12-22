import { CRTProvider, ThemeProvider, ToasterProvider, TooltipProvider } from "@retrofuturism/ui";
import { MissionControlDashboard } from "./dashboard/mission-control-dashboard";
import { ComponentGalleryPage } from "./gallery/component-gallery-page";
import { useHashRoute, type AppRoute } from "./routing/use-hash-route";
import { useScrollToRouteTarget } from "./routing/use-scroll-to-route-target";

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
