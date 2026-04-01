import { useEffect, useState, type FC } from "react";

interface KnowledgeAccordionsItem {
  iconId: string;
  title?: string;
  exception?: string;
  content: string[];
}

interface KnowledgeAccordionsProps {
  title?: string;
  items: KnowledgeAccordionsItem[];
}

const KnowledgeAccordions: FC<KnowledgeAccordionsProps> = ({
  title,
  items,
}) => {
  // Массив индексов открытых аккордеонов
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  // Переключаем аккордеон
  const toggleAccordion = (index: number) => {
    if (openIndexes.includes(index)) {
      // Закрываем, убираем из массива
      setOpenIndexes(openIndexes.filter((i) => i !== index));
    } else {
      // Открываем, добавляем в массив
      setOpenIndexes([...openIndexes, index]);
    }
  };

  // Функции для открытия/закрытия всех сразу
  useEffect(() => {
    const openAll = () => setOpenIndexes(items.map((_, i) => i));
    openAll();
  }, []);

  //  const closeAll = () => setOpenIndexes([]);

  return (
    <div className="bg-brand-vtor rounded-[12px] px-3.5 py-5 flex flex-col gap-4 mx-3">
      {title && (
        <div className="text-lg font-medium text-brand-secondary">{title}</div>
      )}

      {items.map((item, index) => {
        const isOpen = openIndexes.includes(index);

        return (
          <div key={index} className="flex gap-3">
            <div className="flex-1 flex flex-col">
              {/* Заголовок + плюсик */}
              <div className="flex justify-between items-start gap-2 mb-1">
                {/* Иконка */}
                <div className="w-7.5 h-[32px] flex-shrink-0 self-start text-brand-secondary">
                  <svg className="w-7.5 h-[32px]">
                    <use xlinkHref={`/sprite/sprite.svg#${item.iconId}`} />
                  </svg>
                </div>
                {/* Заголовок */}
                <div className="flex-1">
                  <div className="text-[16px] text-brand-secondary leading-[1.25]">
                    {item.title}
                  </div>
                  {item.exception && (
                    <div className="text-[14px] text-grayscale-700 leading-[1.57]">
                      {item.exception}
                    </div>
                  )}
                </div>

                {/* Плюсик */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className={`w-6 h-6 flex items-center justify-center rounded-full border border-grayscale-200 bg-grayscale-100 text-brand-secondary opacity-100
                    `}
                >
                  <svg className="w-6 h-6">
                    <use xlinkHref="/sprite/sprite.svg#plus" />
                  </svg>
                </button>
              </div>

              {/* Контент */}
              <div
                className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out`}
                style={{
                  maxHeight: isOpen ? `1500px` : "0",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <ul className="mt-2 pb-5 border-b border-grayscale-200">
                  {item.content.map((line, i) => (
                    <li
                      key={i}
                      className="text-[14px] text-grayscale-900 leading-[1.57]"
                    >
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KnowledgeAccordions;
