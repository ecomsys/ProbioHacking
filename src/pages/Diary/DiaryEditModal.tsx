import SecondaryButton from "@/UI/Buttons/SecondaryButton";
import { useState } from "react";
import TimePicker from "react-time-picker";

import type { DiaryRecord } from "./DiaryMocks";

interface DiaryEditModalProps {
  record: DiaryRecord;
  onClose: () => void;
  onEdit: (time: string, name: string) => void;
  onDelete: () => void;
}

export function DiaryEditModal({
  record,
  onClose,
  onEdit,
  onDelete,
}: DiaryEditModalProps) {
  const [newTime, setNewTime] = useState(record.time);
  const [newName, setNewName] = useState(record.name);

  const [timeError, setTimeError] = useState(false);
  const [nameError, setNameError] = useState(false);

  // Соохраним
  const handleSave = () => {
    let valid = true;

    if (!newTime.trim()) {
      setTimeError(true);
      valid = false;
    }

    if (!newName.trim()) {
      setNameError(true);
      valid = false;
    }

    if (!valid) return;

    const formattedName = newName.charAt(0).toUpperCase() + newName.slice(1);
    onEdit(newTime.trim(), formattedName);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-brand-vtor rounded-[20px] w-full mr-3 ml-3 px-3 py-5 relative max-w-[416px]">
        {/* Заголовок и крестик */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[20px] leading-[1.8] text-brand-secondary font-semibold">
            Редактировать запись
          </h3>
          <button onClick={onClose} className="text-gray-500 font-bold text-xl">
            <svg className="w-6 h-6">
              <use xlinkHref="/sprite/sprite.svg#close" />
            </svg>
          </button>
        </div>

        {/* Поля редактирования */}
        <div className="flex flex-col gap-6 mb-6">
          <div
            tabIndex={0}
            className="relative focus:outline-none focus-within:outline-none"
          >
            <TimePicker
              onChange={(val) => {
                setNewTime(val || "");
                if (timeError && val) setTimeError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.target.blur();
                }
              }}
              value={newTime}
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

          <div className="relative">
            <input
              type="text"
              value={newName}
              onChange={(e) => {
                let val = e.target.value;
                if (val.length > 0) {
                  val = val.charAt(0).toUpperCase() + val.slice(1);
                }
                setNewName(val);
                if (nameError && val) setNameError(false);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.currentTarget.blur();
                }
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
        </div>

        {/* Кнопка Сохранить */}
        <SecondaryButton
          title="Сохранить"
          onClick={handleSave}
          className="w-full mb-3"
        />

        {/* Ряд: Удалить + Отмена */}
        <div className="flex gap-3">
          <SecondaryButton
            title="Удалить"
            onClick={onDelete}
            className="flex-1 bg-red-500 text-white"
          />
          <SecondaryButton
            title="Отмена"
            onClick={onClose}
            className="flex-1 bg-grayscale-500 text-black"
          />
        </div>
      </div>
    </div>
  );
}
