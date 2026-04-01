import { type FC } from "react";

interface GreenModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  text?: string;
}

const GreenModal: FC<GreenModalProps> = ({
  isOpen,
  onClose,
  title,
  description,
  text,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {/* Оверлей */}
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      {/* Окно */}
      <div className="relative w-full mx-3 max-w-[350px] min-h-[250px] border-solid border-[2px] border-brand-vtor bg-brand-primary rounded-[24px] px-1.5 py-3 flex flex-col items-center justify-center text-center">
        {/* Крестик */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white text-lg"
        >
          <svg className="w-6 h-6">
            <use xlinkHref="/sprite/sprite.svg#close" />
          </svg>
        </button>

        {title && (
          <h3 className="text-2xl text-white font-montserrat mb-3">{title}</h3>
        )}

        {description && (
          <p className="text-[16px] text-white font-montserrat">
            {description}
          </p>
        )}

        {text && (
          <p className="px-2 self-start text-left text-[16px] text-white font-medium font-roboto leading-[1.15]">
            {text}
          </p>
        )}
      </div>
    </div>
  );
};

export default GreenModal;
