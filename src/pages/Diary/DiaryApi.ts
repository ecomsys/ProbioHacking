import axios from "axios";
import { mockWeekDiary, type DiaryRecord } from "./DiaryMocks";

/* =======================
   CONFIG
======================= */

const USE_MOCK = true;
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
  getRecords: async (date: string): Promise<DiaryRecord[]> => {
    console.warn("[MOCK] getRecords:", date);
    await new Promise((r) => setTimeout(r, 400));
    return mockWeekDiary[date] || [];
  },

  addRecord: async (
    date: string,
    record: Omit<DiaryRecord, "id" | "date">
  ): Promise<DiaryRecord> => {
    console.warn("[MOCK] addRecord:", date, record);
    await new Promise((r) => setTimeout(r, 300));

    const newRecord: DiaryRecord = {
      id: crypto.randomUUID(),
      date,
      time: record.time,
      name: record.name,
    };

    if (!mockWeekDiary[date]) mockWeekDiary[date] = [];
    mockWeekDiary[date].push(newRecord);

    return newRecord;
  },

  updateRecord: async (
    date: string,
    id: string,
    record: Omit<DiaryRecord, "id" | "date">
  ): Promise<DiaryRecord> => {
    console.warn("[MOCK] updateRecord:", date, id, record);
    await new Promise((r) => setTimeout(r, 300));

    if (!mockWeekDiary[date]) mockWeekDiary[date] = [];

    mockWeekDiary[date] = mockWeekDiary[date].map((r) =>
      r.id === id ? { ...r, ...record } : r
    );

    const updated = mockWeekDiary[date].find((r) => r.id === id)!;
    return updated;
  },

  deleteRecord: async (date: string, id: string): Promise<void> => {
    console.warn("[MOCK] deleteRecord:", date, id);
    await new Promise((r) => setTimeout(r, 300));

    if (!mockWeekDiary[date]) return;
    mockWeekDiary[date] = mockWeekDiary[date].filter((r) => r.id !== id);
  },
};

/* =======================
   PUBLIC API
======================= */

export const diaryApi = {
  getRecords: async (date: string): Promise<DiaryRecord[]> => {
    if (USE_MOCK) return mockApi.getRecords(date);
    const res = await realApi.get("/diary", { params: { date } });
    return res.data?.records || [];
  },

  addRecord: async (
    date: string,
    record: Omit<DiaryRecord, "id" | "date">
  ) => {
    if (USE_MOCK) return mockApi.addRecord(date, record);
    const res = await realApi.post("/diary", { date, ...record });
    return res.data;
  },

  updateRecord: async (
    date: string,
    id: string,
    record: Omit<DiaryRecord, "id" | "date">
  ) => {
    if (USE_MOCK) return mockApi.updateRecord(date, id, record);
    const res = await realApi.put(`/diary/${id}`, { date, ...record });
    return res.data;
  },

  deleteRecord: async (date: string, id: string) => {
    if (USE_MOCK) return mockApi.deleteRecord(date, id);
    await realApi.delete(`/diary/${id}`, { data: { date } });
  },
};
