import { type FC } from "react";

import WebApp from "@twa-dev/sdk";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";
import SectionTitle from "@/components/SectionTitle";
import { ProgressBar } from "@/UI/ProgressBar";
import { RadioOption } from "@/UI/RadioOption";
import { Input } from "@/UI/Input";
import { NavButton } from "@/UI/Buttons/NavButton";

// Данные для ШАГА 11
const STEP_SUBJECT = "Лимфатическая система";
const STEP_QUESTION = "Есть ли признаки застоя лимфы?";
const STEP_OPTIONS = [
  "Нет отёков, лёгкость в теле, чистые миндалины",
  "Частые простуды, увеличенные лимфоузлы, аллергии",
  "Воспалённые гланды, чувство жара в лимфоузлах",
  "Отёки, тяжесть, ощущение “забитости”",
];
const STEP_PLACEHOLDER = "Например: да, вот такие...";

// КОМПОНЕТ ШАГ 11
const Step11: FC = () => {
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, next, prev, step } = useQuestionnaire(userId);

  // Валидация: выбран хотя бы один вариант или введён свой
  const isValid = !!data.step11 || !!data.step11_custom;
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
            checked={data.step11 === opt}
            onChange={() => {
              if (data.step11 === opt) {
                setField("step11", undefined); //  снимаем
              } else {
                setField("step11", opt); // выбираем
              }
            }}
          />
        ))}

        {/* Своё */}
        <Input
          label="Свой вариант ответа:"
          placeholder={STEP_PLACEHOLDER}
          value={data.step11_custom || ""}
          onChange={(v) => setField("step11_custom", v)}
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

export default Step11;
