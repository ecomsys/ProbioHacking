import { type FC, type ReactNode } from "react";

interface ChildWhiteButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

const ChildWhiteButton: FC<ChildWhiteButtonProps> = ({
  children,
  onClick,
  className,
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full
        flex items-center justify-center gap-1
        px-[56px] h-[45px]
        border border-brand-vtor
        rounded-[20px]     
        ${disabled ? "opacity-50" : ""}  
        ${className || ""}
      `}
    >
      {children}
    </button>
  );
};

export default ChildWhiteButton;
