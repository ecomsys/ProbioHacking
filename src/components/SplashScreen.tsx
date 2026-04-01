import { useState, useEffect } from "react";

export function SplashScreen({ delay = 2000, onFinish }: { delay?: number; onFinish?: () => void }) {
  const [hidden, setHidden] = useState(true); // для плавного появления/исчезания
  const [removed, setRemoved] = useState(false);

  // Функция скрытия
  const startHide = () => {
    if (removed) return; // уже удалено
    setHidden(true);
    setTimeout(() => {
      setRemoved(true);
      onFinish?.();
    }, 500); // duration-500ms
  };

  useEffect(() => {
    // плавное появление через небольшой timeout
    const appearTimeout = setTimeout(() => setHidden(false), 50);

    // таймер для автоматического скрытия
    const hideTimeout = setTimeout(() => startHide(), delay);

    const skip = () => startHide();
    window.addEventListener("click", skip);
    window.addEventListener("touchstart", skip);

    return () => {
      clearTimeout(appearTimeout);
      clearTimeout(hideTimeout);
      window.removeEventListener("click", skip);
      window.removeEventListener("touchstart", skip);
    };
  }, [delay]);

  if (removed) return null;

  return (
    <div
      className={`
        fixed inset-0 z-[9999] flex items-center justify-center
        bg-gradient-to-br from-[#3c805b] to-[#639b7c]
        text-white text-center
        font-sans
        transition-opacity duration-500 ease-in-out
        ${hidden ? "opacity-0" : "opacity-100"}
      `}
    >
      <div className="flex flex-col items-center gap-5 px-3 max-w-[375px]">
        <h1
          className={`
            font-avantgardectt text-[40px] font-normal uppercase
            transform transition-all duration-700 ease-out
            ${hidden ? "-translate-y-8 opacity-0" : "translate-y-0 opacity-100"}
          `}
        >
          PROBIOHACKING
        </h1>
        <p
          className={`
            text-brand-vtor text-[16px] font-sans
            transform transition-all duration-700 ease-out delay-100
            ${hidden ? "translate-y-4 opacity-0" : "translate-y-0 opacity-100"}
          `}
        >
          PROBIOHACKING — ваш цифровой наставник по здоровью. Мы создаем
          индивидуальную, научно обоснованную программу, объединяющую передовые
          достижения медицины и проверенные временем практики, чтобы вы могли не
          просто жить дольше, а жить полной жизнью в любом возрасте.
        </p>
      </div>
    </div>
  );
}
