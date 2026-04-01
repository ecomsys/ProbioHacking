import { type FC } from "react";

interface TextAreaProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (v: string) => void;
}

export const TextArea: FC<TextAreaProps> = ({
  label,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <div className="flex flex-col">
      <label className="text-sm text-grayscale-100 font-montserrat leading-[2.29] font-normal mb-1">
        {label}
      </label>

      <textarea
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="
          bg-[#f8f8f8]
          border border-[#e5e5e5]
          rounded-lg
          p-3
          placeholder:text-grayscale-500
          text-brand-secondary
          text-sm
          leading-[1.5]
          tracking-[0.01em]
          focus:outline-none
          focus:ring-2
          focus:ring-grayscale-500
          min-h-[109px]
          max-h-[109px]
          resize-none
        "
        style={{ boxShadow: "0 1px 2px 0 rgba(0, 0, 0, 0.05)" }}
      />
    </div>
  );
};
