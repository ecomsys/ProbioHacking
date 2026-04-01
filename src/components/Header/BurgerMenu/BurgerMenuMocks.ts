// Типы для истории запросов
export interface HistoryRequest {
  id: string;
  text: string;
}

export interface HistoryGroup {
  group: string;           // Например: "Вчера", "Прошлая неделя"
  requests: HistoryRequest[];
}

// Моки истории запросов
export const BurgerMenuDrawerMocks: HistoryGroup[] = [
  {
    group: "Вчера",
    requests: [
      { id: "1", text: "Комплексная диагностика поможе..." },
    ],
  },
  {
    group: "Прошлая неделя",
    requests: [
      { id: "2", text: "Комплексная диагностика поможе..." },
    ],
  },
  {
    group: "30 дней",
    requests: [
      { id: "3", text: "Комплексная диагностика поможе..." },
      { id: "4", text: "Комплексная диагностика поможе..." },
      { id: "5", text: "Комплексная диагностика поможе..." },
      { id: "6", text: "Комплексная диагностика поможе..." },          
    ],
  },
];
