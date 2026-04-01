import { type FC } from "react";

import WebApp from "@twa-dev/sdk";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";
import SectionTitle from "@/components/SectionTitle";
import { ProgressBar } from "@/UI/ProgressBar";
import { RadioOption } from "@/UI/RadioOption";
import { Input } from "@/UI/Input";
import { NavButton } from "@/UI/Buttons/NavButton";

// Данные для ШАГА 7
const STEP_SUBJECT = "Опорно-двигательная система";
const STEP_QUESTION = "Как вы чувствуете свои мышцы, суставы и кости?";
const STEP_OPTIONS = [
  "Гибкость, сила, нет болей",
  "Суставы хрустят, скованность, мышечные спазмы",
  "Воспаления, отёки, чувство жара в суставах",
  "Тяжесть, отёки, ноющие боли, скованность по утрам",
];
const STEP_PLACEHOLDER = "Например: всегда все болит...";

// КОМПОНЕТ ШАГ 7
const Step7: FC = () => {
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, next, prev, step } = useQuestionnaire(userId);
  // Валидация: выбран хотя бы один вариант или введён свой
  const isValid = !!data.step7 || !!data.step7_custom;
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
            checked={data.step7 === opt}
            onChange={() => {
              if (data.step7 === opt) {
                setField("step7", undefined); //  снимаем
              } else {
                setField("step7", opt); // выбираем
              }
            }}
          />
        ))}

        {/* Своё */}
        <Input
          label="Свой вариант ответа:"
          placeholder={STEP_PLACEHOLDER}
          value={data.step7_custom || ""}
          onChange={(v) => setField("step7_custom", v)}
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

export default Step7;
