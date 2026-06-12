"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { Level } from "@/lib/levels";

/** null = "Auto" — defer to each category's own adaptive level. */
export type LevelChoice = Level | null;

type LevelContextValue = {
  choice: LevelChoice;
  setChoice: (c: LevelChoice) => void;
};

const LevelContext = createContext<LevelContextValue>({
  choice: null,
  setChoice: () => {},
});

export function LevelProvider({ children }: { children: React.ReactNode }) {
  const [choice, setChoiceState] = useState<LevelChoice>(null);

  useEffect(() => {
    const saved = localStorage.getItem("bolo-level");
    if (saved === "beginner" || saved === "intermediate" || saved === "advanced") {
      setChoiceState(saved);
    } else {
      setChoiceState(null);
    }
  }, []);

  const setChoice = (next: LevelChoice) => {
    setChoiceState(next);
    if (next) localStorage.setItem("bolo-level", next);
    else localStorage.removeItem("bolo-level");
  };

  return (
    <LevelContext.Provider value={{ choice, setChoice }}>
      {children}
    </LevelContext.Provider>
  );
}

export function useLevel() {
  return useContext(LevelContext);
}
