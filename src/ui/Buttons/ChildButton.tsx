import { type FC, type ReactNode } from "react";

interface ChildButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  height?: number;
  px?: number;
}

const ChildButton: FC<ChildButtonProps> = ({
  children,
  onClick,
  className,
  disabled = false,
  height = 40,
  px = 56,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`w-full flex items-center justify-center gap-1 px-[${px}px] border border-black rounded-[20px] ${className || ""}`}
      style={{ "height": height }}
    >
      {children}
    </button>
  );
};

export default ChildButton;
