export interface QuickRequestResponse {
  id: string;          // уникальный ID
  iconId: string;        // SVG ID код
  title: string;       // заголовок
  description: string; // описание
}


export const quickResponse: QuickRequestResponse[] = [
  {
    id: "energy_tonus",
    iconId: "lightning",
    title: "Энергия и тонус",
    description: "Как повысить жизненную энергию и избавиться от хронической усталости"
  },
  {
    id: "memory_clarity",
    iconId: "battery",
    title: "Память и ясность ума",
    description: "Как улучшить память, концентрацию и когнитивные функции"
  },
  {
    id: "stress_balance",
    iconId:"key",
    title: "Стресс и баланс",
    description: "Как повысить стрессоустойчивость и эмоциональную стабильность"
  },
  {
    id: "immunity_protection",
    iconId: "chield",
    title: "Иммунитет и защита",
    description: "Как укрепить естественный иммунитет и снизить частоту заболеваний"
  },
  {
    id: "joints_mobility",
    iconId: "settings",
    title: "Суставы и подвижность",
    description: "Как поддержать здоровье суставов, гибкость и легкость движений"
  },
  {
    id: "digestion_metabolism",
    iconId: "diet",
    title: "Пищеварение и метаболизм",
    description: "Как наладить работу ЖКТ и избавиться от дискомфорта"
  },
  {
    id: "immunity_training",
    iconId: "cardiagram",
    title: "Иммунитет при нагрузках",
    description: "Как поддержать иммунитет в период интенсивных тренировок и снизить риск инфекций"
  },
  {
    id: "detox_cleansing",
    iconId: "hourglass",
    title: "Детокс и очищение",
    description: "Как помочь организму выводить метаболиты, снизить интоксикацию после нагрузок"
  },
  {
    id: "sleep_recovery",
    iconId: "steps",
    title: "Качество сна и нервовосстановление",
    description: "Как улучшить глубокий сон и ускорить восстановление ЦНС после нагрузок"
  }
];
