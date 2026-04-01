import WebApp from "@twa-dev/sdk";
import { useRef, useEffect } from "react";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";
import { useScrollToTopOnStep } from "@/hooks/useScrollToTopOnStep";

import IntroStep from "@/pages/Diagnostics/Steps/IntroStep";
import Step1 from "@/pages/Diagnostics/Steps/Step1";
import Step2 from "@/pages/Diagnostics/Steps/Step2";
import Step3 from "@/pages/Diagnostics/Steps/Step3";
import Step4 from "@/pages/Diagnostics/Steps/Step4";
import Step5 from "@/pages/Diagnostics/Steps/Step5";
import Step6 from "@/pages/Diagnostics/Steps/Step6";
import Step7 from "@/pages/Diagnostics/Steps/Step7";
import Step8 from "@/pages/Diagnostics/Steps/Step8";
import Step9 from "@/pages/Diagnostics/Steps/Step9";
import Step10 from "@/pages/Diagnostics/Steps/Step10";
import Step11 from "@/pages/Diagnostics/Steps/Step11";
import Step12 from "@/pages/Diagnostics/Steps/Step12";
import Step13 from "@/pages/Diagnostics/Steps/Step13";
import Step14 from "@/pages/Diagnostics/Steps/Step14";
import Step15_17 from "@/pages/Diagnostics/Steps/Step15_17";

// ... остальные шаги

const steps = [
  <IntroStep />,
  <Step1 />,
  <Step2 />,
  <Step3 />,
  <Step4 />,
  <Step5 />,
  <Step6 />,
  <Step7 />,
  <Step8 />,
  <Step9 />,
  <Step10 />,
  <Step11 />,
  <Step12 />,
  <Step13 />,
  <Step14 />,
  <Step15_17 />,
  // ... до Step17
];

export const Questionnaire = () => {
  // безопасно получаем ID пользователя Telegram
  const userId = WebApp.initDataUnsafe?.user?.id ?? "guest"; // если нет user, используем guest
  const { step, resetStep } = useQuestionnaire(String(userId));
  
  const scrollRef = useRef<HTMLDivElement>(null);

   useEffect(() => {
    resetStep(); // при заходе на страницу диагностики сбрасываем только step   
  }, [resetStep]);


  useScrollToTopOnStep(step, scrollRef);
  return (
    <div
      ref={scrollRef}
      className={`scroll-open scroll-touch scrollbar-none overflow-y-auto`}
      style={{ height: "calc(100vh - 84px)" }}
    >
      <div className="min-h-full">
        {/* STEP CONTENT — рендерим компонент текущего шага */}
        {steps[step]}
      </div>

      {/* Фейк скролл-буфер */}
      <div style={{ height: "1px" }} />
    </div>
  );
};
