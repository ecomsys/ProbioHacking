import { useAnalysesStore } from "@/stores/useAnalysesStore";
import { useEffect } from "react";

interface Props {
  userId: string;
  defaultSelectedIndex?: number; // индекс выбранного по умолчанию
}

export default function AnalysisType({ userId, defaultSelectedIndex = 0 }: Props) {
  // подключаем персональный стор
  const { selectedType, setSelectedType } = useAnalysesStore(userId);

  const types = ["Анализ крови", "Гормоны", "Витамины", "Другое"];

  //  если ничего не выбрано — ставим первый элемент или элемент по defaultSelectedIndex
  useEffect(() => {
    if (!selectedType) {
      setSelectedType(types[defaultSelectedIndex]);
    }
  }, [selectedType, defaultSelectedIndex, setSelectedType]);

  return (
    <div className="mx-3 mb-3">
      <h2 className="text-[15px] font-montserrat text-brand-vtor mb-4 mt-2">
        Тип анализа
      </h2>

      <div className="grid grid-cols-2 gap-x-6 gap-y-5">
        {types.map((type) => {
          const active = selectedType === type;

          return (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`w-full border font-montserrat text-[15px] h-[34px] rounded-[16px] transition-colors
                ${
                  active
                    ? "bg-brand-secondary border-brand-secondary text-white"
                    : "bg-transparent border-grayscale-500 text-white"
                }`}
            >
              {type}
            </button>
          );
        })}
      </div>
    </div>
  );
}
