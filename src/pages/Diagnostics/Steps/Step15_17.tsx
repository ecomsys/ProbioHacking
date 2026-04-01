import { type FC, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import WebApp from "@twa-dev/sdk";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";
import SectionTitle from "@/components/SectionTitle";
import { ProgressBar } from "@/UI/ProgressBar";
import { TextArea } from "@/UI/TextArea";
import ChildWhiteButton from "@/UI/Buttons/ChildWhiteButton";
import { Loader } from "@/UI/Loader"; // твой компонент лоадера

const Step15_17: FC = () => {
  const navigate = useNavigate();
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, setCompleted } = useQuestionnaire(userId);
  const [isLoading, setIsLoading] = useState(false);

  // Проверка валидности: все три TextArea должны быть заполнены
  const isValid = useMemo(() => {
    return !!data.step15 && !!data.step16 && !!data.step17;
  }, [data]);

  const handleSubmit = () => {
    if (!isValid) return;

    setIsLoading(true); // показываем лоадер
    
    // имитация отправки на сервер
    setTimeout(() => {
      console.log("Отправляем данные:", data);
      setCompleted(true);
      // reset(); 
      navigate("/health"); // переходим на следующую страницу
    }, 1500); // задержка 1.5 секунды
  };

  // Если загрузка, показываем только лоадер
  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[calc(100vh-84px-106px)]">
        <Loader />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-7 mb-27">
      {/* Заголовок */}
      <SectionTitle
        title="Диагностическая анкета:"
        description="Нервная система"
        classNames="-mb-2"
      />

      {/* STEP 15 */}
      <div className="mx-3 flex flex-col gap-5">
        <ProgressBar
          step={15}
          total={17}
          question="Первый вопрос: оценка состояния"
        />
        <TextArea
          label="Ваш ответ:"
          placeholder="Например: хорошо себя чувствую, небольшая усталость"
          value={data.step15 || ""}
          onChange={(v) => setField("step15", v)}
        />
      </div>

      {/* STEP 16 */}
      <div className="mx-3 flex flex-col gap-5">
        <ProgressBar
          step={16}
          total={17}
          question="Второй вопрос: заключение врачей"
        />
        <TextArea
          label="Ваш ответ:"
          placeholder="Например: рекомендации приняты"
          value={data.step16 || ""}
          onChange={(v) => setField("step16", v)}
        />
      </div>

      {/* STEP 17 */}
      <div className="mx-3 flex flex-col gap-5">
        <ProgressBar
          step={17}
          total={17}
          question="Третий вопрос: семейные факторы"
        />
        <TextArea
          label="Ваш ответ:"
          placeholder="Например: наследственные факторы учтены"
          value={data.step17 || ""}
          onChange={(v) => setField("step17", v)}
        />
      </div>

      {/* Кнопка "Создать программу" */}
      <div className="mx-3 mt-3">
        <ChildWhiteButton onClick={handleSubmit} disabled={!isValid}>
          <span className="text-[14px] font-normal tracking-[-0.02em] text-brand-vtor">
            Создать программу
          </span>
        </ChildWhiteButton>
      </div>
    </div>
  );
};

export default Step15_17;
