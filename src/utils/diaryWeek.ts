
/* =======================
   УТИЛИТЫ ДЛЯ HEADERA ДНЕВНИКА
======================= */
const fullWeekMap: Record<number, string> = {
  0: "воскресенье",
  1: "понедельник",
  2: "вторник",
  3: "среду",
  4: "четверг",
  5: "пятницу",
  6: "субботу",
};

export function getWeekHeader(index: number, days: { date: string }[]) {
  if (index === 0) return "Записи на сегодня";
  if (index === 1) return "Записи на завтра";

  const dayDate = new Date(days[index].date);
  const weekDay = fullWeekMap[dayDate.getDay()];

  return `Записи на ${weekDay}`;
}


/* =======================
   УТИЛИТЫ ДЛЯ ДАТ
======================= */

const weekMap: Record<number, string> = {
  0: "ВС",
  1: "ПН",
  2: "ВТ",
  3: "СР",
  4: "ЧТ",
  5: "ПТ",
  6: "СБ",
};

function formatDate(date: Date) {
  return date.toISOString().split("T")[0]; // YYYY-MM-DD
}

export function generateWeekDays(count = 6) {
  const result = [];
  const today = new Date();

  for (let i = 0; i < count; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    result.push({
      label: weekMap[d.getDay()],
      date: formatDate(d),
      dayNumber: d.getDate(),
    });
  }

  return result;
}
