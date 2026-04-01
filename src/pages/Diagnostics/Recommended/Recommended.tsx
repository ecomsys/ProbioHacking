import WebApp from "@twa-dev/sdk";
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

import RecommendedList from "./RecommendedList";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";

import { RecommendedList_USUAL } from "./RecommendedMocks";

export function Recommended() {
  // получаем состояние из роутера
  const { state } = useLocation();
  // навигация между страницами
  const navigate = useNavigate();

  // подключаем стор анкеты, привязанный к конкретному пользователю для ресета анкета
  const userId = WebApp.initDataUnsafe?.user?.id ?? "guest";
  const { reset: resetQuestionnaire } = useQuestionnaire(String(userId));

  // функция перехода к диагностике
  const getDiagnostic = () => {
    // сброс анкеты перед новым прохождением
    resetQuestionnaire();
    // переход на страницу диагностики
    navigate("/diagnostic/questionnaire");
    console.log("Пройти диагностику здоровья");
  };

  // функция получения дополнительных рекомендаций
  const getRecommends = () => {
    console.log("Получить дополнительные рекомендации");
  };

  // лог выбранного типа анализов
  console.log("Выбранный тип анализов: ", state.type);

  // рендер компонента
  return (
    // основной контейнер со скроллом
    <div
      className="scroll-open scroll-touch scrollbar-none overflow-y-auto"
      style={{ height: "calc(100vh - 84px)" }}
    >
      {/* контейнер для списка рекомендаций */}
      <div className="min-h-full flex flex-col gap-4.5 mb-24">
        <RecommendedList
          items={RecommendedList_USUAL} // список рекомендаций
          getRecommends={getRecommends} // колбэк для доп. рекомендаций
          getDiagnostic={getDiagnostic} // колбэк для диагностики
        />
      </div>

      {/* Фейк скролл-буфер */}
      <div style={{ height: "1px" }} />
    </div>
  );
}
