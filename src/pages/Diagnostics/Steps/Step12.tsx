import { type FC } from "react";

import WebApp from "@twa-dev/sdk";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";
import SectionTitle from "@/components/SectionTitle";
import { ProgressBar } from "@/UI/ProgressBar";
import { RadioOption } from "@/UI/RadioOption";
import { Input } from "@/UI/Input";
import { NavButton } from "@/UI/Buttons/NavButton";

// Данные для ШАГА 12
const STEP_SUBJECT = "Сенсорная система";
const STEP_QUESTION = "Как вы воспринимаете мир через органы чувств?";
const STEP_OPTIONS = [
  "Зрение, слух, обоняние острые, реакция быстрая",
  "Чувствительность к звукам, свету, тактильные перегрузки",
  "Притуплённость чувств, потребность в ярких стимулах",
  "Раздражение от яркого света, громких звуков, острое восприятие запахов",
];
const STEP_PLACEHOLDER = "Например: в полне впорядке, однако...";

// КОМПОНЕТ ШАГ 12
const Step12: FC = () => {
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, next, prev, step } = useQuestionnaire(userId);
  // Валидация: выбран хотя бы один вариант или введён свой
  const isValid = !!data.step12 || !!data.step12_custom;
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
            checked={data.step12 === opt}
            onChange={() => {
              if (data.step12 === opt) {
                setField("step12", undefined); //  снимаем
              } else {
                setField("step12", opt); // выбираем
              }
            }}
          />
        ))}

        {/* Своё */}
        <Input
          label="Свой вариант ответа:"
          placeholder={STEP_PLACEHOLDER}
          value={data.step12_custom || ""}
          onChange={(v) => setField("step12_custom", v)}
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

export default Step12;
