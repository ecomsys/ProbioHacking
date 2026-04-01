import type { FC, ReactNode } from "react";

interface NavButtonProps {
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode; // <- теперь можно передавать любой SVG или элемент
}

export const NavButton: FC<NavButtonProps> = ({
  disabled,
  onClick,
  children,
}) => {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className={`
        w-[45px] h-[45px]
        rounded-full
        flex items-center justify-center
        border
        ${disabled ? "bg-gray-300" : "bg-white"}
      `}
    >
      {children}
    </button>
  );
};
