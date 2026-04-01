// src/pages/Diary/mockDiary.ts

export interface DiaryRecord {
  id: string;
  date: string; // "2026-01-17"
  time: string; // "08:00"
  name: string;
}

/**
 * Хелпер — получаем дату + N дней
 */
const getDatePlus = (plus: number) => {
  const d = new Date();
  d.setDate(d.getDate() + plus);
  return d.toISOString().split("T")[0];
};

export const mockWeekDiary: Record<string, DiaryRecord[]> = {
  [getDatePlus(0)]: [
    {
      id: "1",
      date: getDatePlus(0),
      time: "08:00",
      name: "Магний 400 mg",
    },
    {
      id: "2",
      date: getDatePlus(0),
      time: "09:00",
      name: "Ашваганда 500mg",
    },
    {
      id: "3",
      date: getDatePlus(0),
      time: "12:00",
      name: "Омега-3",
    },
    {
      id: "4",
      date: getDatePlus(0),
      time: "12:30",
      name: "Магний 400 mg",
    },
    {
      id: "5",
      date: getDatePlus(0),
      time: "13:00",
      name: "Цинк",
    },
    {
      id: "6",
      date: getDatePlus(0),
      time: "15:00",
      name: "Витамин B",
    },
    {
      id: "7",
      date: getDatePlus(0),
      time: "16:00",
      name: "Витамин C",
    },
    {
      id: "8",
      date: getDatePlus(0),
      time: "17:00",
      name: "Омега-3",
    },
    {
      id: "9",
      date: getDatePlus(0),
      time: "18:00",
      name: "Прием в больнице",
    },
  ],

  [getDatePlus(1)]: [
    {
      id: "10",
      date: getDatePlus(1),
      time: "08:00",
      name: "Витамин D",
    },
    {
      id: "11",
      date: getDatePlus(1),
      time: "12:00",
      name: "Омега-3",
    },
  ],

  [getDatePlus(2)]: [
    {
      id: "12",
      date: getDatePlus(2),
      time: "07:30",
      name: "Магний 400мг",
    },
    {
      id: "13",
      date: getDatePlus(2),
      time: "13:00",
      name: "Цинк",
    },
  ],

  [getDatePlus(3)]: [
    {
      id: "14",
      date: getDatePlus(3),
      time: "08:00",
      name: "Витамин B",
    },
    {
      id: "15",
      date: getDatePlus(3),
      time: "14:00",
      name: "Ашваганда",
    },
  ],

  [getDatePlus(4)]: [
    {
      id: "16",
      date: getDatePlus(4),
      time: "09:00",
      name: "Магний",
    },
    {
      id: "17",
      date: getDatePlus(4),
      time: "12:30",
      name: "Омега-3",
    },
  ],

  [getDatePlus(5)]: [
    {
      id: "18",
      date: getDatePlus(5),
      time: "08:30",
      name: "Цинк",
    },
    {
      id: "19",
      date: getDatePlus(5),
      time: "10:00",
      name: "Магний",
    },
  ],
};
