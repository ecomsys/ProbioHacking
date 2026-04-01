import axios from "axios";
import {
  newChatWithDiagnostic,
  newChat,
  oldChat,
} from "@/pages/Home/Chat/ChatMocks";
import type { Message } from "@/pages/Home/Chat/ChatMocks";

/* =======================
   CONFIG
======================= */

const USE_MOCK = true; //  потом просто переключишь в false
const API_URL = import.meta.env.VITE_API_URL || "";

/* =======================
   REAL API
======================= */

const realApi = axios.create({
  baseURL: API_URL,
});

/* =======================
   MOCK API
======================= */
const mockApi = {
  getMessages: async ({
    isFirstTimeUser,
    needsDiagnostic,
  }: {
    isFirstTimeUser: boolean;
    needsDiagnostic: boolean;
  }): Promise<Message[]> => {
    console.warn("[MOCK] getMessages");

    // имитация задержки
    await new Promise((r) => setTimeout(r, 500));

    // Логика:
    // Первый раз пользователь — всегда newChat (чистый старт)
    if (isFirstTimeUser) {
      return newChat;
    }

    // Старый пользователь — смотрим, нужна ли диагностика
    if (!isFirstTimeUser && needsDiagnostic) {
      return newChatWithDiagnostic;
    }

    // Старый пользователь, диагностика не нужна — просто старая история
    return oldChat;
  },

  sendMessage: async (msg: Message) => {
    console.warn("[MOCK] sendMessage", msg);
    await new Promise((r) => setTimeout(r, 300));
    return { success: true };
  },
};


/* =======================
   PUBLIC API
======================= */

export const chatApi = {
  // load messages
  getMessages: async (options?: {
    isFirstTimeUser?: boolean;
    needsDiagnostic?: boolean;
    telegramUserId?: string;
  }): Promise<Message[]> => {
    if (USE_MOCK) {
      // передаем параметры моковой логике
      return mockApi.getMessages({
        isFirstTimeUser: options?.isFirstTimeUser ?? false,
        needsDiagnostic: options?.needsDiagnostic ?? false,
      });
    }

    // реальная API
    const res = await realApi.get("/messages", {
      params: { telegramUserId: options?.telegramUserId },
    });

    const data = res.data;

    return Array.isArray(data) ? data : data?.messages ?? [];
  },

  // send message
  sendMessage: async (msg: Message) => {
    if (USE_MOCK) {
      return mockApi.sendMessage(msg);
    }

    return realApi.post("/messages", msg);
  },
};
