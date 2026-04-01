import WebApp from "@twa-dev/sdk";
import TargetList from "@/components/TargetList";
import CreateProgram from "@/components/CreateProgram";
import HealthAccordions from "@/pages/Health/Accordions/HealthAccordions";
import { HealthAccordionsItems } from "@/pages/Health/Accordions/HealthAccordionsMocks";
import SetionHeader from "@/components/SectionTitle";
import ActionInfoButton from "@/UI/Buttons/ActionInfoButton";
import { useKeyboardVisible } from "@/hooks/useKeyboardVisible"; // наш hook

import { useNavigate } from "react-router-dom";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";

export function Health() {
  const userId = String(WebApp.initDataUnsafe?.user?.id);
  const { completed: isDiagnosisCompleted, reset: resetQuestionnaire } =
    useQuestionnaire(userId);

  const keyboardVisible = useKeyboardVisible();
  const navigate = useNavigate();

  // Обработчик кнопки "Создание программы"
  const handleCreateProgram = () => {
    console.log("Создание программы!");
  };

  // Повторная диагностика
  const handleRepeatDiagnosis = () => {
    resetQuestionnaire();
    navigate("/diagnostic/questionnaire"); // переход на страницу диагностики
    console.log("Переход на повторную диагностику");
  };

  return (
    <div
      className={`scroll-open scroll-touch scrollbar-none overflow-y-auto flex flex-col gap-3  ${
        !keyboardVisible ? "pb-26" : ""
      }`}
      style={{ height: "calc(100vh - 84px)" }}
    >
      {/* Заголовок страницы */}
      {isDiagnosisCompleted && (
        <div className="mb-2">
          <SetionHeader
            title="Рекомендации"
            description="Персональная программа"
          />
        </div>
      )}

      {/* Блок приоритетных целей */}
      <TargetList
        title="Приоритетные цели"
        iconId="calendar"
        items={prioritetItems}
        markerColors={prioritetMarkerColors}
      />

      {/* Блок рекомендаций */}
      <HealthAccordions
        title="Рекомендации:"
        items={HealthAccordionsItems}
        isDiagnosisCompleted={isDiagnosisCompleted}
      />

      {/* Персональный куратор */}
      <CreateProgram
        title="Персональный куратор"
        description="Эксперт по здоровью создаст и адаптирует вашу программу на основе диагностики"
        buttonText="Создать программу"
        iconId="group_add"
        onButtonClick={handleCreateProgram}
      />

      {/* Кнопка повторной диагностики */}
      {isDiagnosisCompleted && (
        <div className="mx-3">
          <ActionInfoButton
            title="Пройти диагностику повторно"
            description="12 вопросов о вашем здоровье и образе жизни"
            onClick={handleRepeatDiagnosis}
          />
        </div>
      )}
    </div>
  );
}

/*==========================================================================================================================
Временные данные с сервера
===========================================================================================================================*/

// Блок приоритетных целей
const prioritetItems = [
  { text: "3 месяца: Снизить уровень кортизола на 20%" },
  { text: "6 месяцев: Увеличить фазу глубокого сна до 90 минут" },
  { text: "12 месяцев: Повысить уровень витамина D до оптимального" },
];
const prioritetMarkerColors = ["#E5E45D", "#5D71E5", "#E55D5D"]; // жёлтый, синий, красный
