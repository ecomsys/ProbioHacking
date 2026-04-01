import { create, type StoreApi, type UseBoundStore } from "zustand";
import { persist } from "zustand/middleware";

// ------------------------------
// Интерфейс одного анализа
// ------------------------------
export interface AnalysisItem {
  id: string;      // уникальный идентификатор анализа
  name: string;    // имя/название файла
  date: string;    // дата загрузки
  done: boolean;   // флаг выполнения/обработки
}

// ------------------------------
// Интерфейс состояния стора анализов
// ------------------------------
export interface AnalysesState {
  selectedType: string | null;      // выбранный тип анализа
  uploadedAnalyses: AnalysisItem[]; // массив загруженных анализов

  // методы для управления
  addAnalysis: (item: AnalysisItem) => void;
  deleteAnalysis: (id: string) => void;
  setSelectedType: (type: string) => void;
}

// ------------------------------
// Map для хранения сторов по userId
// ------------------------------
const analysesStores = new Map<
  string,
  UseBoundStore<StoreApi<AnalysesState>>
>();

// ------------------------------
// Фабрика / getter стора для конкретного пользователя
// ------------------------------
export const getAnalysesStore = (
  userId: string,
): UseBoundStore<StoreApi<AnalysesState>> => {
  // если стор для пользователя ещё не создан — создаём
  if (!analysesStores.has(userId)) {
    const store = create<AnalysesState>()(
      persist(
        (set) => ({
          selectedType: null,       // по умолчанию тип не выбран
          uploadedAnalyses: [],     // изначально список пуст

          // добавить анализ в массив
          addAnalysis: (item) =>
            set((s) => ({
              uploadedAnalyses: [...s.uploadedAnalyses, item],
            })),

          // удалить анализ по id
          deleteAnalysis: (id) =>
            set((s) => ({
              uploadedAnalyses: s.uploadedAnalyses.filter((a) => a.id !== id),
            })),

          // установить выбранный тип анализа
          setSelectedType: (type) => set({ selectedType: type }),
        }),
        {
          // ключ в localStorage уникальный для каждого пользователя
          name: `analyses-storage-${userId}`,
        },
      ),
    );

    // сохраняем созданный стор в Map
    analysesStores.set(userId, store);
  }

  // возвращаем стор из Map (гарантированно есть)
  return analysesStores.get(userId)!;
};

// ------------------------------
// Хук для использования сторa в компонентах
// ------------------------------
export const useAnalysesStore = (userId: string) => {
  const store = getAnalysesStore(userId);

  // селекторы на поля стора
  const selectedType = store((s) => s.selectedType);
  const uploadedAnalyses = store((s) => s.uploadedAnalyses);

  // селекторы на методы стора
  const addAnalysis = store((s) => s.addAnalysis);
  const deleteAnalysis = store((s) => s.deleteAnalysis);
  const setSelectedType = store((s) => s.setSelectedType);

  // возвращаем объект с полями и методами
  return {
    selectedType,
    uploadedAnalyses,
    addAnalysis,
    deleteAnalysis,
    setSelectedType,
  };
};

// ------------------------------
// Хук для инициализации стора без подписки
// ------------------------------
export const useInitAnalysesStore = (userId: string) => {
  getAnalysesStore(userId); // просто создаём стор, если ещё нет
};
