"use client";
import React, { createContext, useContext, useState } from "react";
import type { Lang } from "./proschool-data";

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  selectedCourseId: string;
  setSelectedCourseId: (id: string) => void;
  quizSummary: string;
  setQuizSummary: (s: string) => void;
}

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>("uz");
  const [selectedCourseId, setSelectedCourseId] = useState("english");
  const [quizSummary, setQuizSummary] = useState("");

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        selectedCourseId,
        setSelectedCourseId,
        quizSummary,
        setQuizSummary,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}