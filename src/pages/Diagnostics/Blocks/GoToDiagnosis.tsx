import { type FC } from "react";
import { type goToDiagnosisItem } from "./GoToDiagnosisMocks";

interface GoToDiagnosisProps {
  items: goToDiagnosisItem[];
}

const GoToDiagnosis: FC<GoToDiagnosisProps> = ({ items }) => {
  return (
    <>
      <h2 className="mx-3 font-montserrat text-2xl text-white leading-[1.25]">
        Пройди диагностику и получи:
      </h2>
      <div className="mx-3 bg-brand-vtor  rounded-[30px] px-3 py-7.5 flex flex-col gap-6">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-[12px]">
            {/* Иконка */}
            <div className="w-[30px] h-[32px] flex-shrink-0 text-brand-secondary">
              <svg className="w-[30px] h-[32px]">
                <use xlinkHref={`/sprite/sprite.svg#${item.iconId}`} />
              </svg>
            </div>

            <div className="flex-1 flex flex-col gap-1.5">
              {/* Заголовок */}
              <span className="text-[16px] font-semibold text-brand-secondary leading-[1.25]">
                {item.title}
              </span>

              {/* Краткое описание */}
              {item.exception && (
                <span className="text-[12px] font-normal text-grayscale-700">
                  {item.exception}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default GoToDiagnosis;
