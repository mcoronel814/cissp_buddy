export type DomainId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export interface Domain {
  id: DomainId;
  slug: string;
  name: string;
  shortName: string;
  weight: number;
  summary: string;
}

export interface Question {
  id: string;
  domainId: DomainId;
  sectionId?: string;
  stem: string;
  choices: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  choiceRationales: [string, string, string, string];
}

export interface Flashcard {
  id: string;
  domainId: DomainId;
  sectionId?: string;
  front: string;
  back: string;
}

export interface GuideSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  terminal?: { title: string; lines: string[] };
  examAngle: string;
}

export interface StudyGuide {
  domainId: DomainId;
  overview: string;
  sections: GuideSection[];
}

export type Theme = "dark" | "light";

export interface Streak {
  current: number;
  longest: number;
  lastStudyDate: string | null;
}

export interface QuestionStat {
  correct: number;
  incorrect: number;
  lastResult: "correct" | "incorrect" | null;
  flagged: boolean;
  lastAnsweredAt: string | null;
}

export interface CardStat {
  box: 0 | 1 | 2 | 3;
  lastRating: "knew" | "review" | null;
  due: string | null;
  reviews: number;
}

export type SessionKind = "practice" | "mock";

export interface ActiveSession {
  id: string;
  kind: SessionKind;
  label: string;
  questionIds: string[];
  index: number;
  answers: (number | null)[];
  flagged: boolean[];
  revealed: boolean[];
  startedAt: string;
  endsAt: string | null;
  /** Set when the quiz was scoped to one domain, including a section drill. */
  domainId?: DomainId;
}

export interface SessionRecord {
  id: string;
  kind: SessionKind;
  label: string;
  questionIds: string[];
  answers: (number | null)[];
  flagged: boolean[];
  startedAt: string;
  finishedAt: string;
  durationSec: number;
  timed: boolean;
  /** Set when the quiz was scoped to one domain, including a section drill. */
  domainId?: DomainId;
}

export interface Progress {
  version: 1;
  theme: Theme;
  streak: Streak;
  questions: Record<string, QuestionStat>;
  cards: Record<string, CardStat>;
  sessions: SessionRecord[];
  active: ActiveSession | null;
}
