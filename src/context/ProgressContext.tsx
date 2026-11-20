import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getQuestion } from "../content/load";
import { applyCardRating } from "../lib/cards";
import {
  applyFlag,
  applyIndex,
  applyMockChoice,
  applyMockGrade,
  applyPracticeAnswer,
  finishPractice,
} from "../lib/session";
import { emptyProgress, loadProgress, saveProgress } from "../lib/storage";
import type { ActiveSession, Progress, Theme } from "../types";

interface Store {
  progress: Progress;
  storageOk: boolean;
  setTheme: (theme: Theme) => void;
  replaceProgress: (progress: Progress) => void;
  reset: () => void;
  startSession: (active: ActiveSession) => void;
  abandon: () => void;
  answerPractice: (index: number, choice: number) => void;
  chooseMock: (index: number, choice: number) => void;
  move: (index: number) => void;
  flag: (index: number) => void;
  submitMock: () => void;
  finishPracticeSession: () => void;
  rateCard: (cardId: string, rating: "knew" | "review") => void;
}

const ProgressContext = createContext<Store | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const initial = useState(() => loadProgress());
  const [progress, setProgress] = useState(initial[0].progress);
  const [storageOk, setStorageOk] = useState(initial[0].ok);

  useEffect(() => {
    document.documentElement.classList.toggle("light", progress.theme === "light");
    if (!storageOk) return;
    if (!saveProgress(progress)) setStorageOk(false);
  }, [progress, storageOk]);

  useEffect(() => {
    const active = progress.active;
    if (!active || active.kind !== "mock" || !active.endsAt) return;
    const endsAt = new Date(active.endsAt).getTime();
    const tick = () => {
      if (Date.now() >= endsAt) {
        setProgress((current) => applyMockGrade(current, new Date(), getQuestion));
      }
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [progress.active?.id, progress.active?.endsAt, progress.active?.kind]);

  const setTheme = useCallback((theme: Theme) => {
    setProgress((current) => ({ ...current, theme }));
  }, []);

  const replaceProgress = useCallback((next: Progress) => {
    setStorageOk(true);
    setProgress(next);
  }, []);

  const reset = useCallback(() => {
    setStorageOk(true);
    setProgress((current) => emptyProgress(current.theme));
  }, []);

  const startSession = useCallback((active: ActiveSession) => {
    setProgress((current) => ({ ...current, active }));
  }, []);

  const abandon = useCallback(() => {
    setProgress((current) => ({ ...current, active: null }));
  }, []);

  const answerPractice = useCallback((index: number, choice: number) => {
    setProgress((current) => applyPracticeAnswer(current, index, choice, getQuestion));
  }, []);

  const chooseMock = useCallback((index: number, choice: number) => {
    setProgress((current) => applyMockChoice(current, index, choice));
  }, []);

  const move = useCallback((index: number) => {
    setProgress((current) => applyIndex(current, index));
  }, []);

  const flag = useCallback((index: number) => {
    setProgress((current) => applyFlag(current, index));
  }, []);

  const submitMock = useCallback(() => {
    setProgress((current) => applyMockGrade(current, new Date(), getQuestion));
  }, []);

  const finishPracticeSession = useCallback(() => {
    setProgress((current) => finishPractice(current));
  }, []);

  const rateCard = useCallback((cardId: string, rating: "knew" | "review") => {
    setProgress((current) => applyCardRating(current, cardId, rating));
  }, []);

  const store = useMemo<Store>(
    () => ({
      progress,
      storageOk,
      setTheme,
      replaceProgress,
      reset,
      startSession,
      abandon,
      answerPractice,
      chooseMock,
      move,
      flag,
      submitMock,
      finishPracticeSession,
      rateCard,
    }),
    [
      progress,
      storageOk,
      setTheme,
      replaceProgress,
      reset,
      startSession,
      abandon,
      answerPractice,
      chooseMock,
      move,
      flag,
      submitMock,
      finishPracticeSession,
      rateCard,
    ],
  );

  return <ProgressContext.Provider value={store}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Store {
  const store = useContext(ProgressContext);
  if (!store) throw new Error("useProgress must be used inside ProgressProvider");
  return store;
}
