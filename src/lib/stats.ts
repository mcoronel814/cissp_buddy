import { DOMAINS } from "../content/domains";
import type { Progress, Question } from "../types";
import type { Domain } from "../types";

export interface DomainStat {
  domain: Domain;
  correct: number;
  incorrect: number;
  attempted: number;
  bank: number;
  accuracy: number | null;
  coverage: number;
  score: number;
}

export function domainStats(progress: Progress, questions: Question[]): DomainStat[] {
  return DOMAINS.map((domain) => {
    const bank = questions.filter((question) => question.domainId === domain.id);
    let correct = 0;
    let incorrect = 0;
    let attempted = 0;
    for (const question of bank) {
      const stat = progress.questions[question.id];
      if (!stat) continue;
      correct += stat.correct;
      incorrect += stat.incorrect;
      if (stat.correct + stat.incorrect > 0) attempted += 1;
    }
    const accuracy = correct + incorrect > 0 ? correct / (correct + incorrect) : null;
    const coverage = bank.length === 0 ? 0 : attempted / bank.length;
    const score = accuracy == null ? 0 : accuracy * 0.75 + coverage * 0.25;
    return {
      domain,
      correct,
      incorrect,
      attempted,
      bank: bank.length,
      accuracy,
      coverage,
      score,
    };
  });
}

export function readiness(stats: DomainStat[]): number {
  let weighted = 0;
  let weights = 0;
  for (const stat of stats) {
    weighted += stat.score * stat.domain.weight;
    weights += stat.domain.weight;
  }
  if (weights === 0) return 0;
  return (weighted / weights) * 100;
}

export function nextDomain(stats: DomainStat[]): DomainStat {
  const drilled = stats.filter((stat) => stat.attempted >= 5);
  const pool = drilled.length > 0 ? drilled : stats;
  return pool.slice().sort((a, b) => {
    if (drilled.length > 0 && a.score !== b.score) return a.score - b.score;
    if (drilled.length === 0 && a.coverage !== b.coverage) return a.coverage - b.coverage;
    if (a.domain.weight !== b.domain.weight) return b.domain.weight - a.domain.weight;
    return a.domain.id - b.domain.id;
  })[0] as DomainStat;
}

export function missedQuestions(progress: Progress, questions: Question[]): Question[] {
  return questions.filter((question) => progress.questions[question.id]?.lastResult === "incorrect");
}

export function flaggedQuestions(progress: Progress, questions: Question[]): Question[] {
  return questions.filter((question) => progress.questions[question.id]?.flagged);
}
