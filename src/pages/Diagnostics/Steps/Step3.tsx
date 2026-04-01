import { type FC } from "react";

import SectionTitle from "@/components/SectionTitle";
import { ProgressBar } from "@/UI/ProgressBar";
import { RadioOption } from "@/UI/RadioOption";
import { Input } from "@/UI/Input";
import { NavButton } from "@/UI/Buttons/NavButton";

import WebApp from "@twa-dev/sdk";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";

// Данные для ШАГА 3
const STEP_SUBJECT = "Дыхательная система";
const STEP_QUESTION = "Как ваше дыхание в покое и при нагрузке?";
const STEP_OPTIONS = [
  "Дышу свободно, глубоко, нет одышки",
  "Часто вздыхаю, чувство нехватки воздуха, поверхностное дыхание",
  "Ощущение жара в груди, потребность в прохладном воздухе",
  "Дыхание тяжёлое, склонность к заложенности носа",
];
const STEP_PLACEHOLDER = "Например: неспокойное всегда";

// КОМПОНЕТ ШАГ 3
const Step3: FC = () => {
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, next, prev, step } = useQuestionnaire(userId);

  // Валидация: выбран хотя бы один вариант или введён свой
  const isValid = !!data.step3 || !!data.step3_custom;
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
            checked={data.step3 === opt}
            onChange={() => {
              if (data.step3 === opt) {
                setField("step3", undefined); //  снимаем
              } else {
                setField("step3", opt); // выбираем
              }
            }}
          />
        ))}

        {/* Своё */}
        <Input
          label="Свой вариант ответа:"
          placeholder={STEP_PLACEHOLDER}
          value={data.step3_custom || ""}
          onChange={(v) => setField("step3_custom", v)}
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

export default Step3;
