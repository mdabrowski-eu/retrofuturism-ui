import { TopBar } from "../dashboard/top-bar";
import { ComponentShowcase } from "./component-showcase";
import { GALLERY_ENTRIES } from "./gallery-entries";
import { GalleryNavigation } from "./gallery-navigation";
import { GettingStartedSection } from "./getting-started-section";

export function ComponentGalleryPage({ focusedSectionId }: { focusedSectionId?: string }) {
  return (
    <div className="mx-auto flex min-h-screen max-w-[1480px] flex-col gap-4 p-4 lg:p-6">
      <TopBar title="COMPONENT LIBRARY // FIELD MANUAL" activePage="components" />
      <div className="grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
        <GalleryNavigation activeSectionId={focusedSectionId} />
        <main className="flex min-w-0 flex-col gap-6">
          <GettingStartedSection />
          {GALLERY_ENTRIES.map((entry, index) => (
            <ComponentShowcase key={entry.id} entry={entry} sequenceNumber={index + 1} />
          ))}
        </main>
      </div>
    </div>
  );
}
