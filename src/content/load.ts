import type { DomainId, Flashcard, Question, StudyGuide } from "../types";
import { DOMAIN_IDS } from "./counts";
import q1 from "./questions/domain-1.json";
import q2 from "./questions/domain-2.json";
import q3 from "./questions/domain-3.json";
import q4 from "./questions/domain-4.json";
import q5 from "./questions/domain-5.json";
import q6 from "./questions/domain-6.json";
import q7 from "./questions/domain-7.json";
import q8 from "./questions/domain-8.json";
import c1 from "./flashcards/domain-1.json";
import c2 from "./flashcards/domain-2.json";
import c3 from "./flashcards/domain-3.json";
import c4 from "./flashcards/domain-4.json";
import c5 from "./flashcards/domain-5.json";
import c6 from "./flashcards/domain-6.json";
import c7 from "./flashcards/domain-7.json";
import c8 from "./flashcards/domain-8.json";
import g1 from "./guides/domain-1";
import g2 from "./guides/domain-2";
import g3 from "./guides/domain-3";
import g4 from "./guides/domain-4";
import g5 from "./guides/domain-5";
import g6 from "./guides/domain-6";
import g7 from "./guides/domain-7";
import g8 from "./guides/domain-8";

function isDomainId(value: number): value is DomainId {
  return DOMAIN_IDS.includes(value as DomainId);
}

function ingestQuestions(data: unknown, domainId: DomainId): Question[] {
  if (!Array.isArray(data)) throw new Error(`Domain ${domainId} questions are not an array`);
  return data.map((item, index) => {
    const question = item as Question;
    const label = question?.id ?? `#${index}`;
    if (!question || typeof question.id !== "string" || question.domainId !== domainId) {
      throw new Error(`Domain ${domainId} question ${label} has a bad id or domainId`);
    }
    if (question.sectionId != null && typeof question.sectionId !== "string") {
      throw new Error(`${question.id} has a bad sectionId`);
    }
    if (!Array.isArray(question.choices) || question.choices.length !== 4) {
      throw new Error(`${question.id} needs 4 choices`);
    }
    if (!Array.isArray(question.choiceRationales) || question.choiceRationales.length !== 4) {
      throw new Error(`${question.id} needs 4 rationales`);
    }
    if (![0, 1, 2, 3].includes(question.correctIndex)) {
      throw new Error(`${question.id} has a bad correctIndex`);
    }
    if (question.choices.some((choice) => typeof choice !== "string" || choice.trim() === "")) {
      throw new Error(`${question.id} has an empty choice`);
    }
    return question;
  });
}

function ingestCards(data: unknown, domainId: DomainId): Flashcard[] {
  if (!Array.isArray(data)) throw new Error(`Domain ${domainId} flashcards are not an array`);
  return data.map((item, index) => {
    const card = item as Flashcard;
    if (!card || typeof card.id !== "string" || card.domainId !== domainId) {
      throw new Error(`Domain ${domainId} card ${index} is invalid`);
    }
    if (card.sectionId != null && typeof card.sectionId !== "string") {
      throw new Error(`${card.id} has a bad sectionId`);
    }
    if (typeof card.front !== "string" || typeof card.back !== "string") {
      throw new Error(`${card.id} is missing a face`);
    }
    return card;
  });
}

function ingestGuide(guide: StudyGuide, domainId: DomainId): StudyGuide {
  if (guide.domainId !== domainId) throw new Error(`Guide domain ${guide.domainId} does not match ${domainId}`);
  if (!Array.isArray(guide.sections) || guide.sections.length === 0) {
    throw new Error(`Guide ${domainId} has no sections`);
  }
  return guide;
}

const questionGroups: Array<[DomainId, unknown]> = [
  [1, q1],
  [2, q2],
  [3, q3],
  [4, q4],
  [5, q5],
  [6, q6],
  [7, q7],
  [8, q8],
];

const cardGroups: Array<[DomainId, unknown]> = [
  [1, c1],
  [2, c2],
  [3, c3],
  [4, c4],
  [5, c5],
  [6, c6],
  [7, c7],
  [8, c8],
];

export const questions: Question[] = questionGroups.flatMap(([domainId, data]) => ingestQuestions(data, domainId));
export const flashcards: Flashcard[] = cardGroups.flatMap(([domainId, data]) => ingestCards(data, domainId));
export const guides: StudyGuide[] = [g1, g2, g3, g4, g5, g6, g7, g8].map((guide, index) => {
  const domainId = (index + 1) as DomainId;
  if (!isDomainId(domainId)) throw new Error("bad domain");
  return ingestGuide(guide, domainId);
});

const questionMap = new Map<string, Question>();
for (const question of questions) {
  if (questionMap.has(question.id)) throw new Error(`Duplicate question id ${question.id}`);
  questionMap.set(question.id, question);
}

const cardMap = new Map<string, Flashcard>();
for (const card of flashcards) {
  if (cardMap.has(card.id)) throw new Error(`Duplicate card id ${card.id}`);
  cardMap.set(card.id, card);
}

export function getQuestion(id: string): Question | undefined {
  return questionMap.get(id);
}

export function getGuide(domainId: DomainId): StudyGuide | undefined {
  return guides.find((guide) => guide.domainId === domainId);
}

export function questionsForDomain(domainId: DomainId): Question[] {
  return questions.filter((question) => question.domainId === domainId);
}

export function cardsForDomain(domainId: DomainId): Flashcard[] {
  return flashcards.filter((card) => card.domainId === domainId);
}

function assertSection(domainId: DomainId, sectionId: string | undefined, label: string) {
  if (sectionId == null) return;
  if (sectionId.trim() === "") throw new Error(`${label} has an empty sectionId`);
  const guide = guides.find((item) => item.domainId === domainId);
  if (!guide?.sections.some((section) => section.id === sectionId)) {
    throw new Error(`${label} section ${sectionId} is not in domain ${domainId}`);
  }
}

for (const question of questions) assertSection(question.domainId, question.sectionId, question.id);
for (const card of flashcards) assertSection(card.domainId, card.sectionId, card.id);
