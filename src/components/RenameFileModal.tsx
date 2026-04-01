import { useState, useEffect } from "react";
import SecondaryButton from "@/UI/Buttons/SecondaryButton";

interface RenameFileModalProps {
  initialName?: string; // исходное имя файла
  onClose: () => void;
  onSave: (name: string) => void;
  onSkip: () => void; // новая кнопка "Пропустить"
}

// максимальная длина имени файла

export function RenameFileModal({
  initialName = "",
  onClose,
  onSave,
  onSkip,
}: RenameFileModalProps) {
  const [fileName, setFileName] = useState(initialName);
  const [error, setError] = useState(false);

  const FILE_NAME_LENGTH = 50;

  useEffect(() => {
    if (fileName.length > FILE_NAME_LENGTH) {
      const foo = () => {
        setFileName(fileName.slice(0, FILE_NAME_LENGTH));
      };
      foo();
    }
  }, [fileName]);

  const handleSave = () => {
    if (!fileName.trim()) {
      setError(true);
      return;
    }
    onSave(fileName.trim());
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3">
      <div className="bg-brand-vtor rounded-[20px] w-full max-w-[416px] p-5 relative">
        {/* Заголовок */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[20px] leading-[1.8] text-brand-secondary font-semibold">
            Название документа 
          </h3>
          <button onClick={onClose} className="text-gray-500 font-bold text-xl">
            <svg className="w-6 h-6">
              <use xlinkHref="/sprite/sprite.svg#close" />
            </svg>
          </button>
        </div>

        {/* Поле для имени */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="Введите название файла"
            value={fileName}
            onChange={(e) => {
              const val = e.target.value.slice(0, FILE_NAME_LENGTH);
              setFileName(val);
              if (error && val.trim()) setError(false);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
            }}
            className={`bg-[#f8f8f8] border rounded-[8px] min-h-[36px] p-3 w-full text-sm focus:outline-grayscale-500 text-brand-secondary placeholder:text-grayscale-500
              ${error ? "border-red-500" : "border-[#e5e5e5]"}
            `}
          />
          {error && (
            <span className="absolute left-3 top-full mt-0.5 text-red-500 text-[12px]">
              Пожалуйста, введите название
            </span>
          )}
        </div>

        {/* Кнопки: Пропустить и Сохранить */}
        <div className="flex gap-3">
          <button
            onClick={onSkip}
            className="flex-1 bg-gray-500 bg-opacity-50 text-white px-5 py-2 rounded-[12px] text-sm"
          >
            Пропустить
          </button>
          <SecondaryButton
            title="Сохранить"
            onClick={handleSave}
            className="flex-1 text-center"
          />
        </div>
      </div>
    </div>
  );
}
