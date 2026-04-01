// hooks/useScrollToUploaded.ts
import { useEffect, useCallback, type RefObject } from "react";
import { useAnalysesStore } from "@/stores/useAnalysesStore";

export function useScrollToUploaded(targetRef: RefObject<HTMLElement | null>) {
  const analyses = useAnalysesStore((s) => s.uploadedAnalyses);

  // функция скролла, которую можно передавать пропсом
  const scrollToUploaded = useCallback(() => {
    if (targetRef.current) {
      targetRef.current.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [targetRef]);

  // авто-скролл при добавлении новых анализов
  useEffect(() => {
    if (analyses.length > 0) {
      scrollToUploaded();
    }
  }, [analyses.length, scrollToUploaded]);

  return scrollToUploaded;
}
