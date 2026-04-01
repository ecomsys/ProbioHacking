import { type FC } from "react";

interface ActionInfoButtonProps {
  title: string;
  description: string;
  onClick: () => void;
}

const ActionInfoButton: FC<ActionInfoButtonProps> = ({
  title,
  description,
  onClick,
}) => {
  return (
    <button
      onClick={onClick}
      className="w-full border border-white rounded-[30px] px-4 py-3 flex items-center gap-2"
    >
      {/* Левая колонка */}
      <div className="flex-1 flex flex-col text-left">
        <span className="text-[16px] text-white">
          {title}
        </span>
        <span className="text-[11px]  text-grayscale-200">
          {description}
        </span>
      </div>

      {/* Правая колонка (иконка) */}
      <div className="w-[36px] h-[36px] flex items-center justify-center flex-shrink-0">
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M27 18L27.5303 17.4697L28.0607 18L27.5303 18.5303L27 18ZM9 18.75C8.58579 18.75 8.25 18.4142 8.25 18C8.25 17.5858 8.58579 17.25 9 17.25V18V18.75ZM21 12L21.5303 11.4697L27.5303 17.4697L27 18L26.4697 18.5303L20.4697 12.5303L21 12ZM27 18L27.5303 18.5303L21.5303 24.5303L21 24L20.4697 23.4697L26.4697 17.4697L27 18ZM27 18V18.75H9V18V17.25H27V18Z"
            fill="#CE9D35"
          />
        </svg>
      </div>
    </button>
  );
};

export default ActionInfoButton;
