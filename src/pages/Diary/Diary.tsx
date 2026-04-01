import { useState, useEffect } from "react";

import SectionTitle from "@/components/SectionTitle";
import { DiaryAddModal } from "./DiaryAddModal";
import { DiaryEditModal } from "./DiaryEditModal";
import { diaryApi } from "./DiaryApi";
import type { DiaryRecord } from "./DiaryMocks";
import { generateWeekDays, getWeekHeader } from "@/utils/diaryWeek";

/* =======================
   ДАТЫ НА 6 ДНЕЙ
======================= */
const days = generateWeekDays(6);

export function Diary() {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [records, setRecords] = useState<DiaryRecord[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [actionModalOpen, setActionModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<DiaryRecord | null>(
    null,
  );
  const [loading, setLoading] = useState(false);

  const activeDate = days[activeDayIndex].date;

  /* =======================
     ЗАГРУЗКА
  ======================= */
  const loadRecords = async () => {
    try {
      setLoading(true);
      const data = await diaryApi.getRecords(activeDate);

      // Сортировка по времени (HH:mm)
      const sortedData = data.sort((a, b) => {
        const [ah, am] = a.time.split(":").map(Number);
        const [bh, bm] = b.time.split(":").map(Number);
        return ah !== bh ? ah - bh : am - bm;
      });

      setRecords(sortedData);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecords();
  }, [activeDate]);

  /* =======================
     ДОБАВЛЕНИЕ
  ======================= */
  const handleAddRecord = async (time: string, name: string) => {
    if (!name.trim()) return;
    await diaryApi.addRecord(activeDate, { time, name });
    await loadRecords();
    setModalOpen(false);
  };

  /* =======================
     РЕДАКТИРОВАНИЕ
  ======================= */
  const handleEditRecord = async (time: string, name: string) => {
    if (!selectedRecord) return;
    await diaryApi.updateRecord(activeDate, selectedRecord.id, { time, name });
    setSelectedRecord(null);
    setActionModalOpen(false);
    await loadRecords();
  };

  /* =======================
     УДАЛЕНИЕ
  ======================= */
  const handleDeleteRecord = async () => {
    if (!selectedRecord) return;
    await diaryApi.deleteRecord(activeDate, selectedRecord.id);
    setSelectedRecord(null);
    setActionModalOpen(false);
    await loadRecords();
  };

  /* =======================
     HEADER
  ======================= */
  const headerText = getWeekHeader(activeDayIndex, days);

  return (
    <div
      className="scroll-open scroll-touch scrollbar-none overflow-y-auto "
      style={{ height: "calc(100vh - 84px)" }}
    >
      <div className="min-h-full pb-32">
        <SectionTitle
          title="Дневник"
          description="Отслеживайте своё самочувствие"
          classNames="mb-6.5"
        />

        {/* ТАБЫ */}
        <div className="px-3 flex justify-between gap-3 overflow-x-auto mb-8">
          {days.map((day, idx) => {
            const isActive = idx === activeDayIndex;
            return (
              <div
                key={day.date}
                onClick={() => setActiveDayIndex(idx)}
                className={`flex flex-col items-center justify-center gap-2 px-3 py-2 rounded-[30px] cursor-pointer border ${
                  isActive
                    ? "bg-brand-secondary text-white border-brand-secondary"
                    : "bg-transparent text-white border-white"
                }`}
              >
                <span className="text-sm tracking-[-0.02em] leading-[1.5] text-grayscale-100">
                  {day.label}
                </span>
                <span className="text-sm tracking-[-0.02em] leading-[1.5] text-brand-vtor">
                  {day.date.slice(-2)}
                </span>
              </div>
            );
          })}
        </div>

        {/* БЛОК */}
        <div className="mx-3 bg-brand-vtor rounded-[20px] px-5 py-7.5 relative">
          <h2 className="text-[16px] mb-4 text-black font-montserrat leading-[2]">
            {headerText}
          </h2>

          {loading ? (
            <p className="text-grayscale-700 text-sm">Загрузка...</p>
          ) : (
            <ul className="flex flex-col gap-3.5">
              {records.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-5 text-black cursor-pointer"
                  onClick={() => {
                    setSelectedRecord(item);
                    setActionModalOpen(true);
                  }}
                >
                  <span className="text-grayscale-700 text-[15px] leading-[1.33] min-w-10">
                    {item.time}
                  </span>
                  <span className="pr-8.5 font-medium text-brand-secondary text-[16px] leading-[1.25]">
                    {item.name}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* ПЛЮС */}
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="absolute bottom-7.5 right-5 w-7.5 h-7.5 inline-flex items-center justify-center rounded-full border border-grayscale-200 bg-grayscale-100 text-brand-secondary"
          >
            <svg className="w-6 h-6">
              <use xlinkHref="/sprite/sprite.svg#plus" />
            </svg>
          </button>
        </div>
      </div>

      {/* Фейк скролл-буфер */}
      <div style={{ height: "1px" }} />

      {/* МОДАЛКА ДОБАВИТЬ */}
      {modalOpen && (
        <DiaryAddModal
          onClose={() => setModalOpen(false)}
          onAddRecord={handleAddRecord}
        />
      )}

      {/* МОДАЛКА РЕДАКТИРОВАТЬ / УДАЛИТЬ */}
      {actionModalOpen && selectedRecord && (
        <DiaryEditModal
          record={selectedRecord}
          onClose={() => {
            setActionModalOpen(false);
            setSelectedRecord(null);
          }}
          onEdit={handleEditRecord}
          onDelete={handleDeleteRecord}
        />
      )}
    </div>
  );
}
