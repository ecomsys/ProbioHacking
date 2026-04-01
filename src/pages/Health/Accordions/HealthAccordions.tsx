import { useState, type FC } from "react";
import GreenModal from "../../../components/GreenModal";

interface HealthAccordionsItem {
  iconId: string; // SVG ID
  title: string;
  exception: string;
  content: string;
}

interface HealthAccordionsProps {
  title: string;
  items: HealthAccordionsItem[];
  isDiagnosisCompleted: boolean;
}

const HealthAccordions: FC<HealthAccordionsProps> = ({
  title,
  items,
  isDiagnosisCompleted,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Клик по плюсику
  const toggleAccordion = (index: number) => {
    // Если диагностика НЕ пройдена → показываем модалку
    if (!isDiagnosisCompleted) {
      setIsModalOpen(true);
      return;
    }

    // Если пройдена → работаем как обычный аккордеон
    // Переключение аккордеона по индексу
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <>
      <div className="bg-brand-vtor rounded-[12px] p-4 flex flex-col gap-4 mx-3">
        {/* Заголовок всего блока */}
        <div className="text-lg font-medium text-brand-secondary">{title}</div>

        {/* Список аккордеонов */}
        {items.map((item, index) => {
          const isOpen = openIndex === index;

          return (
            <div key={index} className="flex gap-3">
              {/* Левая иконка */}
              <div className="w-7.5 h-[32px] flex-shrink-0 self-start text-brand-secondary">
                <svg className="w-7.5 h-[32px]">
                  <use xlinkHref={`/sprite/sprite.svg#${item.iconId}`} />
                </svg>
              </div>

              {/* Вторая колонка: заголовок + плюсик и контент */}
              <div className="flex-1 flex flex-col">
                {/* Заголовок + плюсик */}
                <div className="flex justify-between items-start gap-2">
                  {/* Заголовок и краткое описание */}
                  <div className="flex-1">
                    <div className="text-[15px] text-brand-secondary leading-[1.25] mb-1.5">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-grayscale-700">
                      {item.exception}
                    </div>
                  </div>

                  {/* Плюсик */}
                  <button
                    type="button"
                    onClick={() => toggleAccordion(index)}
                    className={`w-6 h-6 flex items-center justify-center rounded-full border
                    ${
                      isOpen
                        ? "border-grayscale-300 bg-grayscale-200 text-grayscale-500 opacity-50"
                        : "border-grayscale-200 bg-grayscale-100 text-brand-secondary opacity-100"
                    }`}
                  >
                    <svg className="w-6 h-6">
                      <use xlinkHref="/sprite/sprite.svg#plus" />
                    </svg>
                  </button>
                </div>

                {/* Контент аккордеона */}
                <div
                  className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out`}
                  style={{
                    // maxHeight и opacity управляют анимацией
                    maxHeight: isOpen ? "1500px" : "0",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  {/* Контент всегда в DOM, чтобы плавно закрывался */}
                  <div
                    className={`mt-1.5 border-t border-grayscale-200 pt-2 text-[12px] text-brand-secondary font-medium`}
                  >
                    {item.content}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ===== МОДАЛКА ===== */}
      {isModalOpen && (
        <GreenModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Пройдите диагностику"
          description="Для того, чтобы узнать свои рекомендации, для начала необходимо пройти диагностику."
        />
      )}
    </>
  );
};

export default HealthAccordions;
