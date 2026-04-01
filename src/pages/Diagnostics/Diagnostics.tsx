import { useNavigate } from "react-router-dom";

import PersonalDiagnostics from "@/pages/Diagnostics/Blocks/PersonalDiagnostic";
import GoToDiagnosis from "@/pages/Diagnostics/Blocks/GoToDiagnosis";

import { goToDiagnosisMocks } from "@/pages/Diagnostics/Blocks/GoToDiagnosisMocks";

export function Diagnostics() {
  const navigate = useNavigate();

  // Обработчик кнопки "Заполнить анкету"
  const handleFillOutQuestionnaire = () => {
    navigate("/diagnostic/questionnaire");
    console.log("Заполнить анкету");
  };

  // Переход на мои анализы
  const handleMyAnalyses = () => {
    navigate("/diagnostic/analyses");
    console.log("Переход на Мои анализы");
  };

  return (
    <div
      className={`scroll-open scroll-touch scrollbar-none overflow-y-auto`}
      style={{ height: "calc(100vh - 84px)" }}
    >
      <div className="min-h-full flex flex-col gap-4.5 mb-24">
        {/* Персональная диагностика */}
        <PersonalDiagnostics
          onClickButtonQuestionnaire={handleFillOutQuestionnaire}
          onClickButtonMyAnalyses={handleMyAnalyses}
        />

        {/* Пройди диагностику и получи: */}
        <GoToDiagnosis items={goToDiagnosisMocks} />
      </div>

      {/* Фейк скролл-буфер */}
      <div style={{ height: "1px" }} />
    </div>
  );
}
