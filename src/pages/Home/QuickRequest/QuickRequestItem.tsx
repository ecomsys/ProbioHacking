import { type FC } from "react";

interface QuickRequestItemProps {
  iconId: string; // SVG код иконки с сервера
  title: string;
  description: string;
  onClick?: () => void;
}

const QuickRequestItem: FC<QuickRequestItemProps> = ({
  iconId,
  title,
  description,
  onClick,
}) => {
  return (
    <div
      className="flex items-center py-1.5 px-2 rounded-[10px] bg-white" // всегда белый фон, hover/cursor убраны
      onClick={onClick}
    >
      {/* Левая колонка: SVG иконка */}
      <div className="w-[54px] h-[54px] flex-shrink-0 bg-grayscale-100 rounded-[10px] flex items-center justify-center">
        <svg className="w-[48px] h-[48px]">
          <use xlinkHref={`/sprite/sprite.svg#${iconId}`} />
        </svg>
      </div>

      {/* Правая колонка: заголовок + описание */}
      <div className="flex-1 flex flex-col ml-3">
        <div className="text-brand-secondary leading-[1.25] text-[16px] font-medium">
          {title}
        </div>
        <div className="text-grayscale-700 text-sm leading-[1.43]">
          {description}
        </div>
      </div>
    </div>
  );
};

export default QuickRequestItem;
