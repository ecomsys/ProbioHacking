
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Greeting from "@/components/Greating";
import InputWithButton from "@/UI/InputWithButton";
import CreateProgram from "@/components/CreateProgram";
import { useKeyboardVisible } from "@/hooks/useKeyboardVisible"; // наш hook

import QuickRequestsBlock from "@/pages/Home/QuickRequest/QuickRequestBlock";
import { quickResponse } from "@/pages/Home/QuickRequest/QuickRequestMocks";

export function Home() {
  const navigate = useNavigate();

  const keyboardVisible = useKeyboardVisible();
  // Состояние для поля ввода вопроса
  const [question, setQuestion] = useState("");


  // Обработчик кнопки "Спросить о рекомендациях"
  const handleAsk = async () => {
    if (!question.trim()) return;

    // Передаём текст в чат через state
    navigate("/home/chat", { state: { initialMessage: question.trim() } });

    setQuestion(""); // очищаем поле
  };

  // Обработчик кнопки "Создание программы"
  const handleCreateProgram = () => {
    navigate("/health");
    // console.log("Создание программы!");
  };

  // Обработчик клика по карточке быстрого запроса
  const handleQuickRequestClick = (id: string) => {
    console.log("Выбрана карточка с ID:", id);
    // Здесь можно будет добавить запрос к серверу для получения персональных рекомендаций
  };

  return (
    <div
      className={`scroll-open scroll-touch scrollbar-none overflow-y-auto flex flex-col gap-5 ${
        !keyboardVisible ? "pb-26" : "pb-5"
      }`}
      style={{ height: "calc(100vh - 84px)" }}
    >
      {/* Приветствие пользователя */}
      <Greeting text="Добро пожаловать" />

      {/* Поле ввода вопроса с кнопкой */}
      <InputWithButton
        value={question}
        onChange={setQuestion}
        placeholder="Спросить о рекомендациях"
        onButtonClick={handleAsk}
      />

      {/* Персональными рекомендациями (создать програму )*/}
      <CreateProgram
        title="Персональные рекомендации"
        description="Наш ИИ-агент подготовит программу персональные рекомендации и программу для вас"
        buttonText="Создать программу"
        iconId="group_add"
        onButtonClick={handleCreateProgram}
      />

      {/* Блок быстрых запросов */}
      <QuickRequestsBlock
        header="Быстрые запросы"
        requests={quickResponse}
        onItemClick={handleQuickRequestClick}
      />
    </div>
  );
}
