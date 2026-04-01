import { useEffect, useState } from "react";

/**
 * Хук возвращает true, если клавиатура (мобильная) открыта
 */
export function useKeyboardVisible(threshold = 150) {
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const initialHeight = window.innerHeight;

    const handleResize = () => {
      const heightDiff = initialHeight - window.innerHeight;
      setKeyboardVisible(heightDiff > threshold); // если уменьшение больше threshold, значит клавиатура
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [threshold]);

  return keyboardVisible;
}
