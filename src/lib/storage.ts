import type {
  ActiveSession,
  CardStat,
  DomainId,
  Progress,
  QuestionStat,
  SessionKind,
  SessionRecord,
  Streak,
  Theme,
} from "../types";

export const STORAGE_KEY = "eight-domains.v1";

type MemoryStorage = Pick<Storage, "getItem" | "setItem">;

export function emptyProgress(theme: Theme = "dark"): Progress {
  return {
    version: 1,
    theme,
    streak: { current: 0, longest: 0, lastStudyDate: null },
    questions: {},
    cards: {},
    sessions: [],
    active: null,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nonNegative(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
}

function dateOrNull(value: unknown): string | null {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : null;
}

function isoOrNull(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const time = Date.parse(value);
  return Number.isNaN(time) ? null : value;
}

function parseStreak(value: unknown): Streak {
  if (!isRecord(value)) return { current: 0, longest: 0, lastStudyDate: null };
  const current = nonNegative(value.current);
  const longest = Math.max(nonNegative(value.longest), current);
  return { current, longest, lastStudyDate: dateOrNull(value.lastStudyDate) };
}

function parseQuestionStat(value: unknown): QuestionStat | null {
  if (!isRecord(value)) return null;
  const last = value.lastResult;
  return {
    correct: nonNegative(value.correct),
    incorrect: nonNegative(value.incorrect),
    lastResult: last === "correct" || last === "incorrect" ? last : null,
    flagged: value.flagged === true,
    lastAnsweredAt: isoOrNull(value.lastAnsweredAt),
  };
}

function parseQuestions(value: unknown): Record<string, QuestionStat> {
  if (!isRecord(value)) return {};
  const questions: Record<string, QuestionStat> = {};
  for (const [id, stat] of Object.entries(value)) {
    const parsed = parseQuestionStat(stat);
    if (parsed && id.length > 0 && id.length < 80) questions[id] = parsed;
  }
  return questions;
}

function parseCard(value: unknown): CardStat | null {
  if (!isRecord(value)) return null;
  const box = value.box;
  if (box !== 0 && box !== 1 && box !== 2 && box !== 3) return null;
  const rating = value.lastRating;
  return {
    box,
    lastRating: rating === "knew" || rating === "review" ? rating : null,
    due: dateOrNull(value.due),
    reviews: nonNegative(value.reviews),
  };
}

function parseCards(value: unknown): Record<string, CardStat> {
  if (!isRecord(value)) return {};
  const cards: Record<string, CardStat> = {};
  for (const [id, stat] of Object.entries(value)) {
    const parsed = parseCard(stat);
    if (parsed) cards[id] = parsed;
  }
  return cards;
}

function stringIds(value: unknown): string[] | null {
  if (!Array.isArray(value) || value.length > 200) return null;
  if (!value.every((item) => typeof item === "string" && item.length > 0 && item.length < 80)) return null;
  return value.slice();
}

function answerList(value: unknown, length: number): (number | null)[] | null {
  if (!Array.isArray(value) || value.length !== length) return null;
  const answers: (number | null)[] = [];
  for (const item of value) {
    if (item == null) answers.push(null);
    else if (item === 0 || item === 1 || item === 2 || item === 3) answers.push(item);
    else return null;
  }
  return answers;
}

function optionalDomainId(value: unknown): DomainId | undefined {
  if (value === 1 || value === 2 || value === 3 || value === 4 || value === 5 || value === 6 || value === 7 || value === 8) {
    return value;
  }
  return undefined;
}

function flagList(value: unknown, length: number): boolean[] | null {
  if (!Array.isArray(value) || value.length !== length) return null;
  if (!value.every((item) => typeof item === "boolean")) return null;
  return value.slice();
}

function parseSession(value: unknown): SessionRecord | null {
  if (!isRecord(value)) return null;
  const kind = value.kind;
  if (kind !== "practice" && kind !== "mock") return null;
  const questionIds = stringIds(value.questionIds);
  if (!questionIds || typeof value.id !== "string" || typeof value.label !== "string") return null;
  const answers = answerList(value.answers, questionIds.length);
  const flagged = flagList(value.flagged, questionIds.length);
  const startedAt = isoOrNull(value.startedAt);
  const finishedAt = isoOrNull(value.finishedAt);
  if (!answers || !flagged || !startedAt || !finishedAt) return null;
  const domainId = optionalDomainId(value.domainId);
  return {
    id: value.id,
    kind,
    label: value.label.slice(0, 120),
    questionIds,
    answers,
    flagged,
    startedAt,
    finishedAt,
    durationSec: nonNegative(value.durationSec),
    timed: value.timed === true,
    ...(domainId ? { domainId } : {}),
  };
}

function parseSessions(value: unknown): SessionRecord[] {
  if (!Array.isArray(value)) return [];
  return value.map(parseSession).filter((session): session is SessionRecord => session != null).slice(0, 50);
}

function parseActive(value: unknown): ActiveSession | null {
  if (value == null) return null;
  if (!isRecord(value)) return null;
  const kind: SessionKind | null = value.kind === "practice" || value.kind === "mock" ? value.kind : null;
  const questionIds = stringIds(value.questionIds);
  if (!kind || !questionIds || questionIds.length === 0) return null;
  if (typeof value.id !== "string" || typeof value.label !== "string") return null;
  const answers = answerList(value.answers, questionIds.length);
  const flagged = flagList(value.flagged, questionIds.length);
  const revealed = flagList(value.revealed, questionIds.length);
  const startedAt = isoOrNull(value.startedAt);
  const endsAt = value.endsAt == null ? null : isoOrNull(value.endsAt);
  if (!answers || !flagged || !revealed || !startedAt) return null;
  if (value.endsAt != null && endsAt == null) return null;
  const index = nonNegative(value.index);
  const domainId = optionalDomainId(value.domainId);
  return {
    id: value.id,
    kind,
    label: value.label.slice(0, 120),
    questionIds,
    index: Math.min(index, questionIds.length - 1),
    answers,
    flagged,
    revealed,
    startedAt,
    endsAt,
    ...(domainId ? { domainId } : {}),
  };
}

export function parseProgress(raw: unknown): Progress | null {
  if (!isRecord(raw) || raw.version !== 1) return null;
  const theme: Theme = raw.theme === "light" ? "light" : "dark";
  return {
    version: 1,
    theme,
    streak: parseStreak(raw.streak),
    questions: parseQuestions(raw.questions),
    cards: parseCards(raw.cards),
    sessions: parseSessions(raw.sessions),
    active: parseActive(raw.active),
  };
}

export function loadProgress(storage: Pick<Storage, "getItem"> = localStorage): { progress: Progress; ok: boolean } {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return { progress: emptyProgress(), ok: true };
    const parsed = parseProgress(JSON.parse(raw));
    if (!parsed) return { progress: emptyProgress(), ok: false };
    return { progress: parsed, ok: true };
  } catch {
    return { progress: emptyProgress(), ok: false };
  }
}

export function saveProgress(progress: Progress, storage: MemoryStorage = localStorage): boolean {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}
