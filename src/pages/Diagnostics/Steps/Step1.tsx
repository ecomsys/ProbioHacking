import { type FC } from "react";
import WebApp from "@twa-dev/sdk";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";

import SectionTitle from "@/components/SectionTitle";
import { ProgressBar } from "@/UI/ProgressBar";
import { RadioOption } from "@/UI/RadioOption";
import { Input } from "@/UI/Input";
import { NavButton } from "@/UI/Buttons/NavButton";


// Данные для ШАГА 1
const STEP_SUBJECT = "Нервная система";
const STEP_QUESTION = "Как вы справляетесь со стрессом и умственной нагрузкой?";
const STEP_OPTIONS = [
  "Умею расслабляться, мысли ясные, концентрация хорошая",
  "Часто чувствую тревогу, мысли скачут, трудно сфокусироваться  ",
  "Раздражительность, нетерпение, умственная перегрузка  ",
  "Апатия, медленное мышление, трудности с принятием решений",
];
const STEP_PLACEHOLDER = "Например: постоянно болит голова";

// КОМПОНЕТ ШАГ 1
const Step1: FC = () => {
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, next, prev, step } = useQuestionnaire(userId);

  // Валидация: выбран хотя бы один вариант или введён свой
  const isValid = !!data.step1 || !!data.step1_custom;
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
            checked={data.step1 === opt}
            onChange={() => {
              if (data.step1 === opt) {
                setField("step1", undefined); //  снимаем
              } else {
                setField("step1", opt); // выбираем
              }
            }}
          />
        ))}

        {/* Своё */}
        <Input
          label="Свой вариант ответа:"
          placeholder={STEP_PLACEHOLDER}
          value={data.step1_custom || ""}
          onChange={(v) => setField("step1_custom", v)}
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

export default Step1;
