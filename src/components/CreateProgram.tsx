import { type FC } from "react";

interface CreateProgramProps {
  title: string;
  description: string;
  buttonText: string;
  iconId: string;               // ID иконки из спрайта
  onButtonClick?: () => void;
}

const CreateProgram: FC<CreateProgramProps> = ({
  title,
  description,
  buttonText,
  iconId,
  onButtonClick,
}) => {
  return (
    <div className="bg-brand-vtor rounded-[12px] px-4 py-3.5 flex flex-col gap-4 mx-3">
      {/* Верхний ряд: иконка + тексты */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 flex-shrink-0 text-brand-secondary ">
            <svg className="w-8 h-8">
              <use xlinkHref={`/sprite/sprite.svg#${iconId}`} />
            </svg>
        </div>
        <div className="flex-1 flex flex-col">
          <div className="text-lg font-medium text-brand-secondary leading-[1.33] mb-1">{title}</div>
          <div className="text-xs text-grayscale-700">{description}</div>
        </div>
      </div>

      {/* Нижний ряд: кнопка */}
      <button
        type="button"
        className="w-full border rounded-[20px] py-2 text-brand-secondary border-brand-secondary border-solid"
        onClick={onButtonClick}
      >
        <span className="text-sm text-brand-secondary tracking-[-0.02em]">{buttonText}</span>
      </button>
    </div>
  );
};

export default CreateProgram;
