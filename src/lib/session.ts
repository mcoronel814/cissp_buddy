import { DOMAINS } from "../content/domains";
import { FULL_DRAW, MIXED_DRAW, QUICK_DRAW } from "../content/counts";
import type { ActiveSession, DomainId, Progress, Question, QuestionStat, SessionRecord } from "../types";
import { localDate } from "./dates";
import { shuffle, uid } from "./shuffle";
import { bumpStreak } from "./streak";

export interface GradedQuestion {
  correctIndex: number;
}

export function blankQuestionStat(): QuestionStat {
  return {
    correct: 0,
    incorrect: 0,
    lastResult: null,
    flagged: false,
    lastAnsweredAt: null,
  };
}

export function drawByCounts(
  questions: Question[],
  counts: Record<DomainId, number>,
  rng: () => number = Math.random,
): { ids: string[]; shortfall: boolean } {
  const picked: string[] = [];
  let shortfall = false;
  for (const domain of DOMAINS) {
    const pool = shuffle(
      questions.filter((question) => question.domainId === domain.id).map((question) => question.id),
      rng,
    );
    const want = counts[domain.id];
    if (pool.length < want) shortfall = true;
    picked.push(...pool.slice(0, Math.min(want, pool.length)));
  }
  return { ids: shuffle(picked, rng), shortfall };
}

export function plannedSize(questions: Question[], counts: Record<DomainId, number>) {
  let total = 0;
  let short = false;
  for (const domain of DOMAINS) {
    const have = questions.filter((question) => question.domainId === domain.id).length;
    const want = counts[domain.id];
    if (have < want) short = true;
    total += Math.min(have, want);
  }
  return { total, short };
}

export type PracticeMode = "domain" | "mixed" | "missed" | "flagged";

export function drawPractice(
  mode: PracticeMode,
  questions: Question[],
  progress: Progress,
  rng: () => number = Math.random,
  domainId?: DomainId,
  sectionId?: string,
): string[] {
  if (mode === "domain" && domainId) {
    return shuffle(
      questions
        .filter(
          (question) =>
            question.domainId === domainId && (sectionId == null || question.sectionId === sectionId),
        )
        .map((question) => question.id),
      rng,
    );
  }
  if (mode === "mixed") return drawByCounts(questions, MIXED_DRAW, rng).ids;
  return shuffle(
    questions
      .filter((question) => {
        const stat = progress.questions[question.id];
        if (!stat) return false;
        if (mode === "flagged") return stat.flagged;
        return stat.lastResult === "incorrect";
      })
      .map((question) => question.id),
    rng,
  );
}

export function drawMock(questions: Question[], preset: "full" | "quick", rng: () => number = Math.random) {
  return drawByCounts(questions, preset === "full" ? FULL_DRAW : QUICK_DRAW, rng);
}

export function createActive(input: {
  kind: ActiveSession["kind"];
  label: string;
  questionIds: string[];
  endsAt: string | null;
  flagged?: boolean[];
  now?: Date;
  domainId?: DomainId;
}): ActiveSession {
  const count = input.questionIds.length;
  return {
    id: uid(),
    kind: input.kind,
    label: input.label,
    questionIds: input.questionIds,
    index: 0,
    answers: Array.from({ length: count }, () => null),
    flagged: input.flagged ?? Array.from({ length: count }, () => false),
    revealed: Array.from({ length: count }, () => false),
    startedAt: (input.now ?? new Date()).toISOString(),
    endsAt: input.endsAt,
    ...(input.domainId ? { domainId: input.domainId } : {}),
  };
}

export function toRecord(active: ActiveSession, now: Date): SessionRecord {
  const started = new Date(active.startedAt).getTime();
  const durationSec = Math.max(0, Math.round((now.getTime() - started) / 1000));
  return {
    id: active.id,
    kind: active.kind,
    label: active.label,
    questionIds: active.questionIds.slice(),
    answers: active.answers.slice(),
    flagged: active.flagged.slice(),
    startedAt: active.startedAt,
    finishedAt: now.toISOString(),
    durationSec,
    timed: active.endsAt != null,
    ...(active.domainId ? { domainId: active.domainId } : {}),
  };
}

export function applyIndex(progress: Progress, index: number): Progress {
  const active = progress.active;
  if (!active || active.questionIds.length === 0) return progress;
  const next = Math.max(0, Math.min(active.questionIds.length - 1, index));
  if (next === active.index) return progress;
  return { ...progress, active: { ...active, index: next } };
}

export function applyFlag(progress: Progress, index: number): Progress {
  const active = progress.active;
  if (!active) return progress;
  const id = active.questionIds[index];
  if (!id) return progress;
  const flagged = active.flagged.slice();
  flagged[index] = !flagged[index];
  const prev = progress.questions[id] ?? blankQuestionStat();
  return {
    ...progress,
    active: { ...active, flagged },
    questions: {
      ...progress.questions,
      [id]: { ...prev, flagged: flagged[index] ?? false },
    },
  };
}

export function applyMockChoice(progress: Progress, index: number, choice: number): Progress {
  const active = progress.active;
  if (!active || active.kind !== "mock") return progress;
  if (choice < 0 || choice > 3) return progress;
  const answers = active.answers.slice();
  answers[index] = choice;
  return { ...progress, active: { ...active, answers } };
}

export function applyPracticeAnswer(
  progress: Progress,
  index: number,
  choice: number,
  lookup: (id: string) => GradedQuestion | undefined,
  now = new Date(),
): Progress {
  const active = progress.active;
  if (!active || active.kind !== "practice") return progress;
  if (active.revealed[index]) return progress;
  const id = active.questionIds[index];
  if (!id || choice < 0 || choice > 3) return progress;
  const question = lookup(id);
  const correct = question != null && choice === question.correctIndex;
  const answers = active.answers.slice();
  answers[index] = choice;
  const revealed = active.revealed.slice();
  revealed[index] = true;
  const prev = progress.questions[id] ?? blankQuestionStat();
  return {
    ...progress,
    active: { ...active, answers, revealed },
    questions:
      question == null
        ? progress.questions
        : {
            ...progress.questions,
            [id]: {
              ...prev,
              correct: prev.correct + (correct ? 1 : 0),
              incorrect: prev.incorrect + (correct ? 0 : 1),
              lastResult: correct ? "correct" : "incorrect",
              lastAnsweredAt: now.toISOString(),
            },
          },
    streak: question == null ? progress.streak : bumpStreak(progress.streak, localDate(now)),
  };
}

export function finishPractice(progress: Progress, now = new Date()): Progress {
  const active = progress.active;
  if (!active || active.kind !== "practice") return progress;
  const answered = active.answers.some((choice) => choice != null);
  const record = toRecord(active, now);
  return {
    ...progress,
    active: null,
    sessions: [record, ...progress.sessions].slice(0, 50),
    streak: answered ? bumpStreak(progress.streak, localDate(now)) : progress.streak,
  };
}

let lastGradedMockId: string | null = null;

export function consumeGradedMock(): string | null {
  const id = lastGradedMockId;
  lastGradedMockId = null;
  return id;
}

export function applyMockGrade(
  progress: Progress,
  now: Date,
  lookup: (id: string) => GradedQuestion | undefined,
): Progress {
  const active = progress.active;
  if (!active || active.kind !== "mock") return progress;
  if (progress.sessions.some((session) => session.id === active.id)) {
    return { ...progress, active: null };
  }
  const questions = { ...progress.questions };
  active.questionIds.forEach((id, index) => {
    const question = lookup(id);
    const prev = questions[id] ?? blankQuestionStat();
    const choice = active.answers[index];
    if (!question) {
      questions[id] = { ...prev, flagged: active.flagged[index] ?? prev.flagged };
      return;
    }
    const correct = choice === question.correctIndex;
    questions[id] = {
      ...prev,
      correct: prev.correct + (correct ? 1 : 0),
      incorrect: prev.incorrect + (correct ? 0 : 1),
      lastResult: correct ? "correct" : "incorrect",
      lastAnsweredAt: now.toISOString(),
      flagged: active.flagged[index] ?? prev.flagged,
    };
  });
  const record = toRecord(active, now);
  lastGradedMockId = active.id;
  return {
    ...progress,
    questions,
    active: null,
    sessions: [record, ...progress.sessions].slice(0, 50),
    streak: bumpStreak(progress.streak, localDate(now)),
  };
}

export interface AttemptScore {
  correct: number;
  answered: number;
  total: number;
  byDomain: Array<{ domainId: DomainId; correct: number; total: number }>;
}

export function scoreAttempt(
  questionIds: string[],
  answers: (number | null)[],
  lookup: (id: string) => (GradedQuestion & { domainId: DomainId }) | undefined,
): AttemptScore {
  let correct = 0;
  let answered = 0;
  const tally = new Map<DomainId, { correct: number; total: number }>();
  questionIds.forEach((id, index) => {
    const question = lookup(id);
    if (!question) return;
    const row = tally.get(question.domainId) ?? { correct: 0, total: 0 };
    row.total += 1;
    const choice = answers[index];
    if (choice != null) {
      answered += 1;
      if (choice === question.correctIndex) {
        correct += 1;
        row.correct += 1;
      }
    }
    tally.set(question.domainId, row);
  });
  return {
    correct,
    answered,
    total: questionIds.length,
    byDomain: DOMAINS.map((domain) => tally.get(domain.id))
      .map((row, index) =>
        row && row.total > 0
          ? { domainId: DOMAINS[index]!.id, correct: row.correct, total: row.total }
          : null,
      )
      .filter((row): row is { domainId: DomainId; correct: number; total: number } => row != null),
  };
}
