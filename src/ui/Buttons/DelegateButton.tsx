// components/DelegateButton.tsx
interface DelegateButtonProps {
  title: string;
  mainIcon: string; // id иконки (microscope)
  modalIcon: string; // id иконки (question)
  onMainClick: () => void;
  onModalClick: () => void;
}

export default function DelegateButton({
  title,
  mainIcon,
  modalIcon,
  onMainClick,
  onModalClick,
}: DelegateButtonProps) {
  return (
    <button
      onClick={onMainClick}
      className="w-full flex items-center justify-center gap-1 h-[48px] text-black px-1
                 border border-grayscale-500
                 bg-brand-vtor
                 rounded-[20px]"
    >
      {/* Левая иконка */}
      <div className="w-7.5 h-8 shrink-0 flex items-center justify-center">
        <svg className="w-7.5 h-8">
          <use xlinkHref={`/sprite/sprite.svg#${mainIcon}`} />
        </svg>
      </div>

      {/* Текст */}
      <span className="tracking-[-0.02em] text-[13px] text-center">
        {title}
      </span>

      {/* Иконка модалки */}
      <div
        onClick={(e) => {
          e.stopPropagation(); // не триггерим основной клик
          onModalClick();
        }}
        className="w-8 h-full flex items-center justify-center ml-1"
      >
        <svg className="w-6 h-6">
          <use xlinkHref={`/sprite/sprite.svg#${modalIcon}`} />
        </svg>
      </div>
    </button>
  );
}
