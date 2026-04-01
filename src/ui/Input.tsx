import { type FC } from "react";

interface InputProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
}

export const Input: FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-grayscale-100 font-montserrat leading-[2.29] font-normal">
        {label}
      </label>

      <input
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="bg-white
                  border border-[#e5e5e5]
                  rounded-lg
                  min-h-[36px]
                  p-3
                  placeholder:text-grayscale-500
                  text-brand-secondary
                  text-sm
                  leading-[1.5]
                  tracking-[0.01em]
                  focus:outline-none
                  focus:ring-2
                  focus:ring-grayscale-500
                "/>
    </div>
  );
};
