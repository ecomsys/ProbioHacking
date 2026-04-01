// src/pages/Deyri/DeyriGuard.tsx
import {Outlet } from "react-router-dom";
import { DiaryEmpty } from "./DiaryEmpty";

// Пока хардкод, потом будем получать из контекста или сервера
const isDiagnosticTrue = true; // true = диагностика пройдена, false = не пройдена

export function DiaryGuard() {
  // Если диагностика не пройдена → редирект на приветственный экран
   if (!isDiagnosticTrue) {
    return <DiaryEmpty />; // просто рендерим компонент, без Navigate
  }

  // Если диагностика пройдена → отрисовываем outlet (сам дневник)
  return <Outlet />;
}
