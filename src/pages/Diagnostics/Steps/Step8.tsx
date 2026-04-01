import { type FC } from "react";

import WebApp from "@twa-dev/sdk";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";
import SectionTitle from "@/components/SectionTitle";
import { ProgressBar } from "@/UI/ProgressBar";
import { RadioOption } from "@/UI/RadioOption";
import { Input } from "@/UI/Input";
import { NavButton } from "@/UI/Buttons/NavButton";

// Данные для ШАГА 8
const STEP_SUBJECT = "Мочевыделительная система";
const STEP_QUESTION = "Голова утром:";
const STEP_OPTIONS = [
  "Мочеиспускание регулярное, цвет светлый, нет отёков",
  "Частые позывы, особенно при стрессе",
  "Моча тёмная, жжение, ощущение жара в почках",
  "Редкие позывы, отёки, бледная моча",
];
const STEP_PLACEHOLDER = "Например: всегда все болит...";

// КОМПОНЕТ ШАГ 8
const Step8: FC = () => {
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, next, prev, step } = useQuestionnaire(userId);

  // Валидация: выбран хотя бы один вариант или введён свой
  const isValid = !!data.step8 || !!data.step8_custom;
  const displayStep = step === 0 ? 1 : step;

  return (
    <div className="flex flex-col gap-4 mb-27">
      {/* Заголовок */}
      <SectionTitle
        title="Диагностическая анкета:"
        description={STEP_SUBJECT}
        classNames="-mb-1"
      />

      <div className="mx-3 flex flex-col gap-3">
        {/* ProgressBar */}
        <ProgressBar step={displayStep} total={17} question={STEP_QUESTION} />

        {/* Список радио */}
        {STEP_OPTIONS.map((opt, idx) => (
          <RadioOption
            key={idx}
            label={opt}
            value={opt}
            checked={data.step8 === opt}
            onChange={() => {
              if (data.step8 === opt) {
                setField("step8", undefined); //  снимаем
              } else {
                setField("step8", opt); // выбираем
              }
            }}
          />
        ))}

        {/* Своё */}
        <Input
          label="Свой вариант ответа:"
          placeholder={STEP_PLACEHOLDER}
          value={data.step8_custom || ""}
          onChange={(v) => setField("step8_custom", v)}
        />
      </div>

      {/* Навигация */}
      <div className="w-[205px] mx-auto flex justify-between mt-6">
        {/* Назад */}
        <NavButton onClick={prev} disabled={false}>
          <svg className="w-8.5 h-8.5 mr-1">
            <use xlinkHref="/sprite/sprite.svg#chevron_l_square" />
          </svg>
        </NavButton>

        {/* Вперёд */}
        <NavButton onClick={next} disabled={!isValid}>
          <svg className="w-8.5 h-8.5">
            <use xlinkHref="/sprite/sprite.svg#chevron_r_square" />
          </svg>
        </NavButton>
      </div>
    </div>
  );
};

export default Step8;
