import { Routes, Route, Navigate } from "react-router-dom";

import { Layout } from "@/layouts/Layout";
import { Home } from "@/pages/Home/Home";
import { Chat } from "@/pages/Home/Chat/Chat";

import { Diagnostics } from "@/pages/Diagnostics/Diagnostics";
import { Questionnaire } from "@/pages/Diagnostics/Questionaire";
import { Analyses } from "@/pages/Diagnostics/Analyses/Analyses";
import { Recommended } from "@/pages/Diagnostics/Recommended/Recommended";

import { Health } from "@/pages/Health/Health";

import { DiaryGuard } from "@/pages/Diary/DiaryGuard";
import { Diary } from "@/pages/Diary/Diary";

import { Knowledge } from "@/pages/Knowledge/Knowledge";

export function AppRouter() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* redirect / -> /home */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        {/* HOME */}
        <Route path="home" element={<Home />} />
        <Route path="home/chat" element={<Chat />} />

        <Route path="diagnostic" element={<Diagnostics />} />
        <Route path="diagnostic/questionnaire" element={<Questionnaire />} />
        <Route path="diagnostic/analyses" element={<Analyses />} />
        <Route path="diagnostic/recommended" element={<Recommended />} />

        <Route path="health" element={<Health />} />
        <Route path="knowledge" element={<Knowledge />} />

        <Route path="diary" element={<DiaryGuard />}>
          <Route index element={<Diary />} />
        </Route>
      </Route>
    </Routes>
  );
}
