import WebApp from "@twa-dev/sdk";
import { useEffect, useRef, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { useLocation } from "react-router-dom";

import InputWithButton from "@/UI/InputWithButton";
import { ServerButton } from "@/UI/Buttons/ServerButton";
import { Loader } from "@/UI/Loader";

import type { Message } from "@/pages/Home/Chat/ChatMocks";
import { chatApi } from "./ChatApi";

/* =======================
   ЛОГГЕР
======================= */
type LogArgs = unknown[];

const log = {
  info: (...args: LogArgs) => console.log("[INFO]", ...args),
  warn: (...args: LogArgs) => console.warn("[WARN]", ...args),
  error: (...args: LogArgs) => console.error("[ERROR]", ...args),
};

/* =======================
   CONFIG
======================= */
const isFirstTimeUser = true; // хардкод, потом с сервера или контекста
const needsDiagnostic = false;

/* =======================
   TYPES
======================= */
interface ChatOutletContext {
  keyboardVisible: boolean;
}

/* =======================
   COMPONENT
======================= */
export function Chat() {
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const { keyboardVisible } = useOutletContext<ChatOutletContext>();
  const user = WebApp.initDataUnsafe?.user;
  const avatarUrl = user?.photo_url || "/images/avatar.png";
  const location = useLocation();

  /* =======================
     Первый рендер
  ======================= */
  useEffect(() => {
    const initChat = async () => {
      let serverMessages: Message[] = [];

      try {
        serverMessages = await chatApi.getMessages({
          isFirstTimeUser,
          needsDiagnostic,
        });
        log.info("Server messages loaded:", serverMessages);
      } catch (error) {
        log.error("Load server messages error:", error);
        serverMessages = [];
      }

      let initialMessages: Message[] = [];
      if (location.state?.initialMessage) {
        const userMessage: Message = {
          id: Date.now().toString(),
          text: location.state.initialMessage,
          from: "user",
          status: "sending",
        };
        initialMessages = [userMessage];

        // Пытаемся отправить на сервер
        try {
          await chatApi.sendMessage(userMessage);
          userMessage.status = "sent";
        } catch (error) {
          userMessage.status = "failed";
          log.error("Failed to send initial message:", error);
        }
      }

      //  Объединяем initialMessage + серверные сообщения
      setMessages([...initialMessages, ...serverMessages]);
      setLoading(false);
    };

    void initChat();
    log.info("User loaded:", user);
  }, []);

  /* =======================
     Автоскролл вниз
  ======================= */
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* =======================
     Отправка сообщения
  ======================= */
  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      from: "user",
      status: "sending",
    };

    setMessages((prev) => [...prev, newMessage]);
    setInputValue("");

    try {
      await chatApi.sendMessage(newMessage);
      setMessages((prev) =>
        prev.map((m) => (m.id === newMessage.id ? { ...m, status: "sent" } : m))
      );
      log.info("Message sent successfully");
    } catch (error) {
      setMessages((prev) =>
        prev.map((m) =>
          m.id === newMessage.id ? { ...m, status: "failed" } : m
        )
      );
      log.error("Failed to send message to server:", error);
    }
  };

  /* =======================
     RENDER
  ======================= */
  if (loading) {
    return (
      <div className="flex items-center justify-center h-[calc(100vh-200px)]">
        <Loader />
      </div>
    );
  }

  return (
    <div
      className="relative text-white"
      style={{
        height: keyboardVisible
          ? "calc(100vh - 84px - 12px)"
          : "calc(100vh - 84px - 104px)",
      }}
    >
      {/* Контент чата */}
      <div
        className="scroll-open scroll-touch scrollbar-none overflow-y-auto px-6 pt-6 pb-4"
        style={{ height: "calc(100% - 80px)" }}
      >
        <div className="h-full">
          {messages.map((msg, i) => {
            const isUser = msg.from === "user";

            return (
              <div
                key={`message-${msg.id}-${i}`}
                className={`flex mb-3 relative ${
                  isUser
                    ? "justify-end text-right"
                    : "-mt-2 text-left justify-start"
                }`}
              >
                <div
                  className={`gap-4 ${
                    isUser ? "items-end" : "items-start"
                  } flex flex-col relative`}
                >
                  {/* Аватар */}
                  {isUser ? (
                    <img
                      src={avatarUrl}
                      alt="avatar"
                      className="w-[35px] h-[35px] rounded-full -mr-1.5"
                    />
                  ) : (
                    <img
                      src="/icons/ai_icon.svg"
                      alt="ai_icon"
                      className="w-10 h-10 rounded-[10px]"
                    />
                  )}

                  {/* Сообщение с цветом по статусу */}
                  <span
                    className={`text-[15px] font-medium leading-[1.6] ${
                      msg.status === "sending"
                        ? "text-gray-300"
                        : msg.status === "sent"
                        ? "text-white"
                        : msg.status === "failed"
                        ? "text-red-300"
                        : "text-white"
                    }                     
                    `}
                  >
                    {msg.text}
                    {/* Красный кружочек с "!" для failed */}
                    {msg.status === "failed" && (
                      <span className="ml-2 w-4 h-4 border border-red-300 text-red-300 inline-flex items-center justify-center rounded-full text-[10px] font-bold">
                        !
                      </span>
                    )}
                  </span>

                  {/* Серверная кнопка */}
                  {!isUser && msg.action && (
                    <ServerButton action={msg.action} />
                  )}
                </div>
              </div>
            );
          })}

          <div ref={messagesEndRef} />
        </div>

        {/* Фейковый буфер */}
        <div style={{ height: "1px" }} />
      </div>

      {/* Форма ввода */}
      <div
        className="absolute bottom-0 w-full"
        style={{ boxSizing: "border-box" }}
      >
        <InputWithButton
          value={inputValue}
          onChange={setInputValue}
          onButtonClick={handleSend}
          placeholder="Спросить о рекомендациях"
        />
      </div>
    </div>
  );
}
