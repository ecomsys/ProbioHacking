import { type FC } from "react";
import { type RecommendedItem } from "./RecommendedMocks";

// кнопка-ребёнок UI
import ChildButton from "@/UI/Buttons/ChildButton";

// пропсы компонента
interface RecommendedListProps {
  items: RecommendedItem[]; // массив рекомендаций
  getDiagnostic?: () => void; // колбэк на кнопку диагностики
  getRecommends?: () => void; // колбэк на кнопку доп. рекомендаций
}

// основной компонент списка рекомендаций
const RecommendedList: FC<RecommendedListProps> = ({
  items,
  getDiagnostic,
  getRecommends,
}) => {
  return (
    <>
      {/* Заголовок */}
      <h2 className="font-montserrat text-brand-vtor leading-[1.45] text-[22px] text-center font-bold">
        Рекомендуемые анализы
      </h2>

      {/* Контейнер для всех рекомендаций */}
      <div className="mx-3 bg-brand-vtor rounded-[30px] px-3 py-7.5 flex flex-col gap-7">
        {/* Перебор всех элементов списка */}
        {items.map((item, index) => (
          <div key={index} className="flex flex-col gap-3">
            {/* Иконка и заголовок */}
            <div className="flex items-center gap-[12px]">
              {/* Иконка */}
              <div className="w-[40px] h-[40px] bg-[#d3d3d3] flex-shrink-0 text-brand-primary rounded-full flex items-center justify-center">
                <svg className="w-[30px] h-[32px]">
                  <use xlinkHref={`/sprite/sprite.svg#${item.iconId}`} />
                </svg>
              </div>

              {/* Заголовок элемента */}
              <span className="text-[18px] font-semibold text-brand-primary leading-[1.25]">
                {item.title}
              </span>
            </div>

            {/* Список пунктов рекомендации */}
            <ul className="marker:text-grayscale-200 marker:text-[18px] list-disc pl-2 flex flex-col gap-3">
              {item.list.map((str, index) => (
                <li
                  key={`list-item-${index}`}
                  className="ml-2 text-grayscale-700 text-sm leading-[1.25]"
                >
                  {str}
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Кнопки действий */}
        <div className="flex flex-col gap-4.5 shrink-0">
          {/* Кнопка пройти диагностику */}
          <ChildButton onClick={getDiagnostic} height={44} px={16}>
            <span className="text-[13px] tracking-[-0.02em] text-black">
              Пройти диагностику здоровья
            </span>
          </ChildButton>

          {/* Кнопка получить доп. рекомендации */}
          <ChildButton onClick={getRecommends} height={44} px={16}>
            <span className="text-[13px] tracking-[-0.02em] text-black">
              Получить дополнительные рекомендации
            </span>
          </ChildButton>
        </div>
      </div>
    </>
  );
};

export default RecommendedList;
