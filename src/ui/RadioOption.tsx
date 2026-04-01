import { type FC } from "react";

interface RadioOptionProps {
  label?: string;
  value?:string;
  checked: boolean;
  onChange: () => void;
}

export const RadioOption: FC<RadioOptionProps> = ({
  label,  
  checked,
  onChange,
}) => {
  return (
    <label className="flex items-center justify-between bg-white border border-gray-500 rounded-[12px] py-2 px-4 cursor-pointer">
      <span className="text-[16px] leading-[1.25] font-normal text-black pr-3">
        {label}
      </span>

      <input
        type="checkbox"
        checked={checked}
        value={label}
        onChange={onChange}
        className="
          shrink-0
          appearance-none
          w-5 h-5
          rounded-full
          border-[4px] border-[#e5e5e5]
          bg-[#e5e5e5]
          ring-[1px] ring-[#acacac]
          checked:bg-brand-secondary
          transition-all duration-200
        "
      />
    </label>
  );
};
