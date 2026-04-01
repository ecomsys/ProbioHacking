// hooks/useScrollToTopOnStep.ts
import { useEffect } from "react";

export const useScrollToTopOnStep = (
  step: number,
  containerRef: React.RefObject<HTMLElement | null>
) => {
  useEffect(() => {
    if (!containerRef.current) return;

    containerRef.current.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [step]);
};
