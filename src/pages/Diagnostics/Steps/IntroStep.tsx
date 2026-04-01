import { type FC, useMemo } from "react";
import { useNavigate } from "react-router-dom";

import { Input } from "../../../UI/Input";
import { NavButton } from "../../../UI/Buttons/NavButton";
import { useQuestionnaire } from "@/stores/useQuestionnaireStore";
import WebApp from "@twa-dev/sdk";

const IntroStep: FC = () => {
 
  const userId = String(WebApp.initDataUnsafe?.user?.id ?? "guest");
  const { data, setField, next, prev, step } = useQuestionnaire(userId);

  const navigate = useNavigate();

  const isValid = useMemo(() => {
    return (
      data.gender &&
      data.fullName &&
      data.birthDate &&
      data.profession &&
      data.city &&
      data.weight &&
      data.height &&
      data.sport
    );
  }, [data]);

  return (
    <div className="mx-3 flex flex-col gap-4 mb-30">
      {/* Заголовок */}
      <h1 className="text-2xl text-white leading-[1.4] font-montserrat font-normal mb-2">
        Диагностическая анкета:
        <br />
        <span>Оценка систем организма</span>
      </h1>

      {/* Пол */}
      <div className="flex items-center gap-6 justify-center mb-2">
        {["male", "female"].map((g) => (
          <label key={g} className="flex items-center gap-5 cursor-pointer">
            <input
              type="radio"
              name="gender"
              className="
          appearance-none 
          w-4.5 h-4.5 
          rounded-full 
          border-[2px] border-[#639B7C] 
          ring-[1px] ring-brand-vtor
          checked:bg-brand-vtor
          transition-all duration-200
        "
              checked={data.gender === g}
              onChange={() => setField("gender", g as "male" | "female")}
            />
            <span className="text-brand-vtor text-[16px] leading-[1.75]">
              {g === "male" ? "Мужчина" : "Женщина"}
            </span>
          </label>
        ))}
      </div>

      {/* Инпуты */}
      <Input
        label="ФИО"
        placeholder="Иван Иванович"
        value={data.fullName || ""}
        onChange={(v) => setField("fullName", v)}
      />

      <Input
        label="Дата рождения"
        placeholder="01.11.1970"
        value={data.birthDate || ""}
        onChange={(v) => setField("birthDate", v)}
      />

      <Input
        label="Ваша профессия"
        placeholder="Инженер"
        value={data.profession || ""}
        onChange={(v) => setField("profession", v)}
      />

      <Input
        label="Город проживания"
        placeholder="Москва"
        value={data.city || ""}
        onChange={(v) => setField("city", v)}
      />

      <Input
        label="Вес"
        placeholder="_ _"
        value={data.weight || ""}
        onChange={(v) => setField("weight", v)}
      />

      <Input
        label="Рост"
        placeholder="_ _"
        value={data.height || ""}
        onChange={(v) => setField("height", v)}
      />

      <Input
        label="Спорт"
        placeholder="Занимаетесь ли вы спортом?"
        value={data.sport || ""}
        onChange={(v) => setField("sport", v)}
      />

      {/* Навигация */}
      <div className="w-[205px] mx-auto flex justify-between mt-4">
        {/* Назад */}

        <NavButton       
          onClick={() => {
            if (step === 0) {
              navigate("/diagnostic"); // возвращаем на страницу диагностики
            } else {
              prev(); // идём на предыдущий шаг
            }
          }}
        >
          <svg className="w-8.5 h-8.5 mr-1">
            <use xlinkHref="/sprite/sprite.svg#chevron_l_square" />
          </svg>
        </NavButton>

        {/* Вперёд */}
        <NavButton disabled={!isValid} onClick={next}>
          <svg className="w-8.5 h-8.5">
            <use xlinkHref="/sprite/sprite.svg#chevron_r_square" />
          </svg>
        </NavButton>
      </div>
    </div>
  );
};

export default IntroStep;
