import WebApp from "@twa-dev/sdk";
import { useState } from "react";
import { Outlet } from "react-router-dom";

import { Header } from "@/components/Header/Header";
import { BottomNav } from "@/components/BottomNav";
import BurgerMenuDrawer from "@/components/Header/BurgerMenu/BurgerMenu";

import { useKeyboardVisible } from "@/hooks/useKeyboardVisible"; // наш hook
import { useInitQuestionnaireStore } from "@/stores/useQuestionnaireStore";
import { useInitAnalysesStore } from "@/stores/useAnalysesStore";

export function Layout() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const keyboardVisible = useKeyboardVisible();

  // инициализируем все сторы для пользоователя
  const userId = String(WebApp.initDataUnsafe?.user?.id);
  useInitQuestionnaireStore(userId);
  useInitAnalysesStore(userId);

  return (
    <div className="app-bg relative text-white font-inter all-touch-none">
      {/* Шапка */}
      <Header onBurgerClick={() => setIsHistoryOpen(true)} />

      {/* Контент */}
      <main
        className="scroll-touch overflow-y-auto scrollbar-none"
        style={{ height: "calc(100vh - 84px)" }}
      >
        <div className={`min-h-full null-container w-full`}>
          <Outlet context={{ keyboardVisible }} />
        </div>
      </main>

      {/* Нижняя навигация скрывается при открытой клавиатуре */}
      {!keyboardVisible && (
        <div className="absolute bottom-0 w-full">
          <BottomNav />
        </div>
      )}

      {/* Drawer */}
      <BurgerMenuDrawer
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        onItemClick={(id) => {
          console.log("ID:", id);
        }}
      />

      <footer />
    </div>
  );
}
