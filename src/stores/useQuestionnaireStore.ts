import { create, type UseBoundStore, type StoreApi } from "zustand";
import { persist } from "zustand/middleware";

// Данные анкеты
interface DiagnosticsQuestionnaireData {
  // Поля первого шага (IntroStep)
  fullName?: string;
  birthDate?: string;
  profession?: string;
  city?: string;
  weight?: string;
  height?: string;
  sport?: string;
  gender?: "male" | "female";

  // Поля последующих шагов
  step1?: string;
  step1_custom?: string;
  step2?: string;
  step2_custom?: string;
  step3?: string;
  step3_custom?: string;
  step4?: string;
  step4_custom?: string;
  step5?: string;
  step5_custom?: string;
  step6?: string;
  step6_custom?: string;
  step7?: string;
  step7_custom?: string;
  step8?: string;
  step8_custom?: string;
  step9?: string;
  step9_custom?: string;
  step10?: string;
  step10_custom?: string;
  step11?: string;
  step11_custom?: string;
  step12?: string;
  step12_custom?: string;
  step13?: string;
  step13_custom?: string;
  step14?: string;
  step14_custom?: string;
  step15?: string;
  step16?: string;
  step17?: string;

  // Булевый маркер — прошёл ли пользователь анкету
  completed?: boolean;
}

// Тип стора анкеты
export interface QuestionnaireStore {
  step: number; // текущий шаг
  data: DiagnosticsQuestionnaireData; // все поля анкеты
  completed: boolean; // булево значение "закончил ли пользователь"

  next: () => void; // перейти на следующий шаг
  prev: () => void; // вернуться на предыдущий шаг

  setField: <K extends keyof DiagnosticsQuestionnaireData>(
    key: K,
    value: DiagnosticsQuestionnaireData[K],
  ) => void; // изменить конкретное поле

  setCompleted: (v: boolean) => void; // пометить, что пользователь закончил анкету
  reset: () => void; // сброс всего стора
  resetStep: () => void; // сброс только текущего шага
}

// Мапа для хранения стора по каждому пользователю
const stores = new Map<string, UseBoundStore<StoreApi<QuestionnaireStore>>>();

// Фабрика стора для пользователя
export const getQuestionnaireStore = (
  userId: string,
): UseBoundStore<StoreApi<QuestionnaireStore>> => {
  // Если для этого userId стор ещё не создан
  if (!stores.has(userId)) {
    const store = create<QuestionnaireStore>()(
      persist(
        (set) => ({
          step: 0,          // стартовый шаг
          data: {},         // пустые данные анкеты
          completed: false, // по умолчанию пользователь не закончил

          next: () => set((s) => ({ step: s.step + 1 })), // перейти вперёд
          prev: () => set((s) => ({ step: Math.max(0, s.step - 1) })), // назад, но не меньше 0

          setField: (key, value) =>
            set((s) => ({ data: { ...s.data, [key]: value } })), // обновляем поле

          setCompleted: (v) => set({ completed: v }), // отмечаем completed

          reset: () =>
            set({
              step: 0,
              data: {},
              completed: false,
            }), // полный сброс

          resetStep: () =>
            set({
              step: 0,
            }), // сброс только шага
        }),
        {
          name: `diagnostics-questionnaire-${userId}`, // уникальный ключ в localStorage
        },
      ),
    );

    // Сохраняем стор в мапу
    stores.set(userId, store);
  }

  // Возвращаем уже существующий или только что созданный стор
  return stores.get(userId)!;
};

// Хук для использования стора внутри компонентов
export const useQuestionnaire = (userId: string) => {
  const store = getQuestionnaireStore(userId); // получаем стор пользователя

  // мемоизированные селекторы для нужных полей
  const step = store((s) => s.step);
  const data = store((s) => s.data);
  const completed = store((s) => s.completed);

  const next = store((s) => s.next);
  const prev = store((s) => s.prev);
  const setField = store((s) => s.setField);
  const setCompleted = store((s) => s.setCompleted);
  const reset = store((s) => s.reset);
  const resetStep = store((s) => s.resetStep);

  return {
    step,
    data,
    completed,
    next,
    prev,
    setField,
    setCompleted,
    reset,
    resetStep
  };
};

// Функция для инициализации стора сразу при старте приложения
export const useInitQuestionnaireStore = (userId: string) => {
  getQuestionnaireStore(userId); // создаём стор, если его нет
};
