// src/pages/Diary/DiaryEmpty.tsx
import  ActionButton  from "@/UI/Buttons/ActionButton";

export function DiaryEmpty() {
  const handleDiagnosticClick = () => {
    // Здесь будет логика перехода к диагностике
    console.log("Переходим к диагностике");
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen px-6 text-center"
     style={{ height: "calc(100vh - 84px - 106px)" }}
    >
      {/* Заголовок */}
      <h1
        className="text-[24px] leading-[1.33] mb-3 font-montserrat text-white"
      >
        Дневник
      </h1>

      {/* Описание */}
      <p className="font-montserrat text-[16px] mb-15 text-white">
        Данный раздел станет доступен после прохождения диагностики вашего здоровья, в которой мы назначим вам рекомендации!
      </p>

      {/* Кнопка */}
      <ActionButton title="Пройти диагностику" onClick={handleDiagnosticClick} className="text-brand-vtor text-sm tracking-[-0.02em]"/>              
    </div>
  );
}
