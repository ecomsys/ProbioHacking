import { type FC } from "react";

interface ProgressBarProps {
  step: number; // текущий шаг
  total: number; // всего шагов
  question?: string;
}

export const ProgressBar: FC<ProgressBarProps> = ({
  step,
  total,
  question,
}) => {
  const percentage = Math.min(100, (step / total) * 100);

  return (
    <div className="bg-brand-vtor rounded-[12px] py-1 px-6 flex flex-col gap-2 text-center">
      {/* Текст "1 из 17" */}
      <span className="text-[15px] text-grayscale-700 font-montserrat font-normal">
        {step}/{total}
      </span>

      {/* Полоска */}
      <div className="bg-gray-200 h-1.5 w-full rounded-full overflow-hidden mb-2">
        <div
          className="bg-yellow-400 h-full"
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Вопрос */}
      <h3 className="text-[16px] font-normal text-brand-secondary font-montserrat">{question}</h3>
    </div>
  );
};
