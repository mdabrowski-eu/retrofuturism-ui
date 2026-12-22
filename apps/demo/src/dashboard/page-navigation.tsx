import { Button } from "@michal.dabrowski/retrofuturism-ui";
import { PAGE_HREFS, type AppPage } from "../routing/use-hash-route";

const PAGE_LABELS: Record<AppPage, string> = {
  dashboard: "Dashboard",
  components: "Components",
};

const NAVIGABLE_PAGES: readonly AppPage[] = ["dashboard", "components"];

export function PageNavigation({ activePage }: { activePage: AppPage }) {
  return (
    <nav aria-label="Pages" className="flex">
      {NAVIGABLE_PAGES.map((page) => (
        <Button key={page} asChild size="sm" variant={page === activePage ? "outline" : "ghost"}>
          <a href={PAGE_HREFS[page]} aria-current={page === activePage ? "page" : undefined}>
            {PAGE_LABELS[page]}
          </a>
        </Button>
      ))}
    </nav>
  );
}
