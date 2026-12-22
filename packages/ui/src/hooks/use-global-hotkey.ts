import { useEffect } from "react";
import { useLatestRef } from "./use-latest-ref";

/** Calls `onPress` for Cmd+`key` (macOS) or Ctrl+`key` (elsewhere) anywhere on the page. */
export function useGlobalHotkey(key: string | null, onPress: () => void) {
  const onPressRef = useLatestRef(onPress);

  useEffect(() => {
    if (!key) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const hasModifier = event.metaKey || event.ctrlKey;
      if (!hasModifier || event.key.toLowerCase() !== key.toLowerCase()) return;
      event.preventDefault();
      onPressRef.current();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [key, onPressRef]);
}
