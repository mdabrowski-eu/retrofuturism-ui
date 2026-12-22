import { cn } from "@michal.dabrowski/retrofuturism-ui";
import { componentSectionHref } from "../routing/use-hash-route";
import { GALLERY_CATEGORIES, GALLERY_ENTRIES, type GalleryCategory } from "./gallery-entries";
import { GETTING_STARTED_SECTION_ID } from "./getting-started-section";

interface GalleryNavigationProps {
  activeSectionId?: string;
}

function NavigationLink({ sectionId, label, isActive }: { sectionId: string; label: string; isActive: boolean }) {
  return (
    <a
      href={componentSectionHref(sectionId)}
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "block px-2 py-1 text-xs uppercase tracking-wider transition-colors",
        isActive ? "bg-crt-primary text-crt-background" : "hover:bg-crt-primary/15",
      )}
    >
      {label}
    </a>
  );
}

function CategoryLinks({ category, activeSectionId }: { category: GalleryCategory; activeSectionId?: string }) {
  const entries = GALLERY_ENTRIES.filter((entry) => entry.category === category);
  return (
    <div className="flex flex-col gap-1">
      <p className="px-2 text-[0.65rem] uppercase tracking-[0.3em] text-crt-primary-muted">{category}</p>
      {entries.map((entry) => (
        <NavigationLink
          key={entry.id}
          sectionId={entry.id}
          label={entry.title}
          isActive={entry.id === activeSectionId}
        />
      ))}
    </div>
  );
}

export function GalleryNavigation({ activeSectionId }: GalleryNavigationProps) {
  return (
    <nav
      aria-label="Components"
      className="scrollbar-crt flex flex-col gap-4 border border-crt-dim bg-crt-surface/70 p-3 lg:sticky lg:top-4 lg:max-h-[calc(100vh-2rem)] lg:overflow-y-auto"
    >
      <NavigationLink
        sectionId={GETTING_STARTED_SECTION_ID}
        label="Getting started"
        isActive={activeSectionId === GETTING_STARTED_SECTION_ID}
      />
      {GALLERY_CATEGORIES.map((category) => (
        <CategoryLinks key={category} category={category} activeSectionId={activeSectionId} />
      ))}
    </nav>
  );
}
