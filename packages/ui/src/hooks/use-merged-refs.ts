import { useCallback, type MutableRefObject, type Ref, type RefCallback } from "react";

function assignRef<Element>(ref: Ref<Element> | undefined, element: Element | null): void {
  if (typeof ref === "function") {
    ref(element);
  } else if (ref) {
    (ref as MutableRefObject<Element | null>).current = element;
  }
}

export function useMergedRefs<Element>(...refs: Array<Ref<Element> | undefined>): RefCallback<Element> {
  return useCallback(
    (element: Element | null) => {
      for (const ref of refs) assignRef(ref, element);
    },
    refs,
  );
}
