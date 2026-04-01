import { type FC } from "react";

interface InputWithButtonProps {
  value: string; // текущее значение input
  onChange: (value: string) => void; // функция для изменения состояния
  placeholder?: string; // placeholder
  onButtonClick?: () => void; // функция при клике на кнопку или Enter
}

const InputWithButton: FC<InputWithButtonProps> = ({
  value,
  onChange,
  placeholder = "Спросить о рекомендациях",
  onButtonClick,
}) => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (onButtonClick) onButtonClick();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center bg-brand-vtor rounded-[50px] px-4 py-2 mx-3"
    >
      {/* Input тянется на всё оставшееся место */}
      <input
        type="text"
        className="flex-1 outline-none text-brand-secondary placeholder-grayscale-700 text-sm font-medium bg-transparent"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />

      {/* Кнопка с кругом и стрелкой */}
      <button
        type="submit" // Важно — чтобы Enter с клавиатуры тоже триггерил onSubmit
        className="ml-3 w-10 h-10 rounded-full border-[#d4d4d4] border-solid flex items-center justify-center text-black"
        style={{
          boxShadow:
            "0 0 2px 1px rgba(0, 0, 0, 0.1), 0 1px 3px 0 rgba(0, 0, 0, 0.1)",
        }}
      >
        <svg className="w-3 h-4.5 ml-1">
          <use xlinkHref="/sprite/sprite.svg#chevron_r" />
        </svg>
      </button>
    </form>
  );
};

export default InputWithButton;
