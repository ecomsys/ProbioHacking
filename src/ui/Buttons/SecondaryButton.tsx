import { type FC } from "react";

interface SecondaryButtonProps {
  title: string;
  iconId?: string; // иконка, например <svg /> или <img />
  onClick?: () => void;
  className?: string; // доп. классы если нужны
}

const SecondaryButton: FC<SecondaryButtonProps> = ({
  title,
  iconId,
  onClick,
  className,
}) => {
  return (
    <button
      onClick={onClick}
      className={`
        self-start inline-flex items-center justify-center gap-2
        px-11 py-3
        border border-white
        rounded-[12px]
        bg-brand-secondary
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

export default SecondaryButton;
