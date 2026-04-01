export interface goToDiagnosisItem {
  iconId: string; // SVG ID 
  title: string; // Заголовок
  exception?: string; // краткое описание, опционально
}

export const goToDiagnosisMocks: goToDiagnosisItem[] = [
  {
    iconId: "medkit",
    title: "Рекомендации по фитотерапии",
    exception: "с учётом выявления дисбалансов",
  },
  {
    iconId: "carbs",
    title: "Экстракты растений",
    exception: "TKM, аюрведа, тибетские формулы",
  },
  {
    iconId: "lightning",
    title: "Адаптогенные и тонизирующие растения",
  },
  {
    iconId: "diet",
    title: "Диетические рекомендации по системам",
  },
  {
    iconId: "steps",
    title: "Дыхательные и двигательные практики",
  },
  {
    iconId: "file",
    title: "Интегрированный план коррекции",
  },
  {
    iconId: "tablet_angle",
    title: "Советы по режиму дня и детоксу",
  },
];
