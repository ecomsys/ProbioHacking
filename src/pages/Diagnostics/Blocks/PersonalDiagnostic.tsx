import { type FC } from "react";
import ChildButton from "@/UI/Buttons/ChildButton";

interface PersonalDiagnosticProps {
  onClickButtonQuestionnaire?: () => void;
  onClickButtonMyAnalyses?: () => void;
}

const PersonalDiagnostics: FC<PersonalDiagnosticProps> = ({
  onClickButtonQuestionnaire,
  onClickButtonMyAnalyses,
}) => {
  return (
    <div className="bg-brand-vtor rounded-[20px] flex flex-col gap-4  p-3 mx-3">
      {/* Персональная диагностика */}
      <div className="block">
        <h2 className="text-[20px] font-montserrat text-brand-secondary">
          Персональная диагностика
        </h2>
        <p className="text-[12px] text-grayscale-700 leading-[2.67] text-brand-secondary">
          Фундамент вашей программы здоровья
        </p>
      </div>

      {/* Ряд 1 */}
      <div className="flex items-center gap-3 text-brand-secondary">
        <div className="w-7.5 h-8 flex-shrink-0">
          <svg className="w-7.5 h-8">
            <use xlinkHref="/sprite/sprite.svg#cardiagram" />
          </svg>
        </div>

        <span className="flex-1 text-[14px] leading-[1.25]">
          Детальный опрос о состояние систем вашего организма с учётом подходов
          фитотерапии, аюрведы, ТКМ и тибетской медицины.
        </span>
      </div>

      {/* Кнопка */}
      <ChildButton onClick={onClickButtonQuestionnaire} className="text-black">
        <div className="w-7.5 h-8 flex-shrink-0">
          <svg className="w-7.5 h-8">
            <use xlinkHref="/sprite/sprite.svg#microscope" />
          </svg>
        </div>
        <span className="text-[13px] font-normal tracking-[-0.02em]">
          Заполнить анкету
        </span>
      </ChildButton>

      {/* Ряд 2 */}
      <div className="flex items-center gap-3 text-brand-secondary">
        <div className="w-7.5 h-8 flex-shrink-0">
          <svg className="w-7.5 h-8">
            <use xlinkHref="/sprite/sprite.svg#gene" />
          </svg>
        </div>

        <span className="flex-1 text-[14px] leading-[1.25]">
          Выявление предрасположенностей и особенностей метаболизма
        </span>
      </div>

      {/* Ряд 3 */}
      <div className="flex items-center gap-3 text-brand-secondary">
        <div className="w-7.5 h-8 flex-shrink-0">
          <svg className="w-7.5 h-8">
            <use xlinkHref="/sprite/sprite.svg#microscope" />
          </svg>
        </div>

        <span className="flex-1 text-[14px] leading-[1.25]">
          Расчет на основе клинических анализов
        </span>
      </div>

      {/* Нижняя кнопка */}
      <ChildButton onClick={onClickButtonMyAnalyses} className="text-black">
        <span className="text-[13px] font-normal tracking-[-0.02em]">
          Мои анализы
        </span>
      </ChildButton>
    </div>
  );
};

export default PersonalDiagnostics;
