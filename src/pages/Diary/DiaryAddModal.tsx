import TimePicker from "react-time-picker";
import { useState } from "react";
import SecondaryButton from "@/UI/Buttons/SecondaryButton";

interface NewRecordModalProps {
  onClose: () => void;
  onAddRecord: (time: string, name: string) => void;
}

export function DiaryAddModal({ onClose, onAddRecord }: NewRecordModalProps) {
  const [newTime, setNewTime] = useState("");
  const [newName, setNewName] = useState("");
  const [timeError, setTimeError] = useState(false);
  const [nameError, setNameError] = useState(false);

  // Добавим в список
  const handleAdd = () => {
    let hasError = false;

    if (!newTime.trim()) {
      setTimeError(true);
      hasError = true;
    }

    if (!newName.trim()) {
      setNameError(true);
      hasError = true;
    }

    if (hasError) return;

    // Сделаем первую букву названия препарата большой
    const formattedName = newName.charAt(0).toUpperCase() + newName.slice(1);

    onAddRecord(newTime.trim(), formattedName);

    // Сброс состояния
    setNewTime("");
    setNewName("");
    setTimeError(false);
    setNameError(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-brand-vtor rounded-[20px] w-full mr-3 ml-3 px-3 py-5 relative max-w-[416px]">
        {/* Верхний ряд: заголовок + крестик */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[20px] leading-[1.8] text-brand-secondary font-semibold">
            Новая запись
          </h3>
          <button onClick={onClose} className="text-gray-500 font-bold text-xl">
            <svg className="w-6 h-6">
              <use xlinkHref="/sprite/sprite.svg#close" />
            </svg>
          </button>
        </div>

        {/* Поля ввода */}
        <div className="flex flex-col gap-6 relative">
          {/* Тайм-пикер с валидацией */}
          <div className="relative focus:outline-none focus-within:outline-none">
            <TimePicker
              onChange={(val) => {
                setNewTime(val || "");
                if (timeError && val) setTimeError(false);
              }}
              value={newTime}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.target.blur();
                }
              }}
              disableClock
              className={`bg-[#f8f8f8] react-time-picker border rounded-[8px] min-h-[36px] px-3 py-2.5 w-full text-sm text-brand-secondary placeholder:text-grayscale-500
              ${timeError ? "border-red-500" : "border-[#e5e5e5]"} focus-within:outline-grayscale-500 focus-within:outline-[2px]
            `}
            />
            {/* Наш кастомный крестик */}
            {newTime && (
              <button
                type="button"
                onClick={() => setNewTime("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 flex items-center justify-center hover:text-gray-600"
              >
                <svg className="w-4 h-4">
                  <use xlinkHref="/sprite/sprite.svg#close" />
                </svg>
              </button>
            )}
            {!newTime && (
              <span className="pl-16 absolute left-3 top-1/2 -translate-y-1/2 text-grayscale-500 text-sm pointer-events-none">
                введите время
              </span>
            )}
            {timeError && (
              <span className="absolute left-3 top-full mt-0.5 text-red-500 text-[12px]">
                Пожалуйста, введите время
              </span>
            )}
          </div>

          {/* Название медикамента */}
          <div className="relative">
            <input
              type="text"
              placeholder="Введите медикамент или действие"
              value={newName}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.currentTarget.blur();
                }
              }}
              onChange={(e) => {
                let val = e.target.value;
                if (val.length > 0) {
                  val = val.charAt(0).toUpperCase() + val.slice(1);
                }
                setNewName(val);
                if (nameError && val) setNameError(false);
              }}
              onFocus={() => setNameError(false)}
              className={`bg-[#f8f8f8] border rounded-[8px] min-h-[36px] p-3 w-full text-sm focus:outline-grayscale-500 text-brand-secondary  placeholder:text-grayscale-500
                ${nameError ? "border-red-500" : "border-[#e5e5e5]"}
              `}
            />
            {nameError && (
              <span className="absolute left-3 top-full mt-0.5 text-red-500 text-[12px]">
                Пожалуйста, введите препарат
              </span>
            )}
          </div>

          {/* Кнопка закрепить */}
          <SecondaryButton
            title="Закрепить"
            onClick={handleAdd}
            className="text-center"
          />
        </div>
      </div>
    </div>
  );
}
