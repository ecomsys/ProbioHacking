import { type FC } from "react";

interface ActionButtonProps {
  title: string;
  iconId?: string; // иконка, например <svg /> или <img />
  onClick?: () => void;
  className?: string; // доп. классы если нужны
}

const ActionButton: FC<ActionButtonProps> = ({
  title,
  iconId,
  onClick,
  className,
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center justify-center gap-2
        px-10 py-3
        border border-white
        rounded-[20px]
        bg-transparent
        text-white               
        ${className || ""}
      `}
    >
      <span>{title}</span>
      {iconId && (
        <svg className="w-5 h-5">
          <use xlinkHref={`/sprite/sprite.svg#${iconId}`} />
        </svg>
      )}
    </button>
  );
};

export default ActionButton;
