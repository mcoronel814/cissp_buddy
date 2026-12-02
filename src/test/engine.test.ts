import { describe, expect, it } from "vitest";
import { DOMAINS } from "../content/domains";
import { FULL_DRAW, MIN_QUESTIONS, MIXED_DRAW, QUICK_DRAW } from "../content/counts";
import { rateCard } from "../lib/cards";
import { addDays, daysBetween, localDate } from "../lib/dates";
import { shuffle } from "../lib/shuffle";
import {
  applyMockChoice,
  applyMockGrade,
  applyPracticeAnswer,
  createActive,
  drawByCounts,
  drawMock,
  drawPractice,
  finishPractice,
  scoreAttempt,
} from "../lib/session";
import { domainStats, nextDomain, readiness } from "../lib/stats";
import { emptyProgress, parseProgress, saveProgress } from "../lib/storage";
import { bumpStreak, effectiveStreak } from "../lib/streak";
import type { DomainId, Progress, Question } from "../types";

function question(id: string, domainId: DomainId, correctIndex: 0 | 1 | 2 | 3 = 0): Question {
  return {
    id,
    domainId,
    stem: `Stem for ${id} that is long enough to be a scenario.`,
    choices: ["alpha", "bravo", "charlie", "delta"],
    correctIndex,
    explanation: "The best choice matches the risk the stem actually asked about.",
    choiceRationales: ["alpha reason", "bravo reason", "charlie reason", "delta reason"],
  };
}

function bank(perDomain: number): Question[] {
  const items: Question[] = [];
  for (const domain of DOMAINS) {
    for (let index = 0; index < perDomain; index += 1) {
      items.push(question(`d${domain.id}-${index}`, domain.id, (index % 4) as 0 | 1 | 2 | 3));
    }
  }
  return items;
}

function memory() {
  const data = new Map<string, string>();
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => {
      data.set(key, value);
    },
  };
}

describe("dates and streak", () => {
  it("counts calendar days across a month boundary", () => {
    expect(daysBetween("2026-01-31", "2026-02-01")).toBe(1);
    expect(addDays("2026-01-31", 1)).toBe("2026-02-01");
  });

  it("bumps, holds, and resets a streak", () => {
    const today = "2026-04-10";
    const first = bumpStreak({ current: 0, longest: 0, lastStudyDate: null }, today);
    expect(first).toEqual({ current: 1, longest: 1, lastStudyDate: today });
    expect(bumpStreak(first, today)).toEqual(first);
    const next = bumpStreak(first, "2026-04-11");
    expect(next.current).toBe(2);
    expect(next.longest).toBe(2);
    const reset = bumpStreak(next, "2026-04-20");
    expect(reset.current).toBe(1);
    expect(reset.longest).toBe(2);
  });

  it("hides a streak that already lapsed", () => {
    const stored = { current: 4, longest: 9, lastStudyDate: "2026-04-01" };
    expect(effectiveStreak(stored, "2026-04-10").current).toBe(0);
    expect(effectiveStreak(stored, "2026-04-10").longest).toBe(9);
    expect(effectiveStreak(stored, "2026-04-02").current).toBe(4);
  });

  it("formats local dates without UTC drift near midnight", () => {
    const date = new Date(2026, 3, 10, 0, 30, 0);
    expect(localDate(date)).toBe("2026-04-10");
  });
});

describe("cards", () => {
  it("schedules knew-it boxes at 1, 3, and 7 days", () => {
    const today = "2026-05-01";
    const once = rateCard(undefined, "knew", today);
    expect(once.box).toBe(1);
    expect(once.due).toBe("2026-05-02");
    const twice = rateCard(once, "knew", today);
    expect(twice.box).toBe(2);
    expect(twice.due).toBe(addDays(today, 3));
    const third = rateCard(twice, "knew", today);
    expect(third.box).toBe(3);
    expect(third.due).toBe(addDays(today, 7));
    const held = rateCard(third, "knew", today);
    expect(held.box).toBe(3);
    const again = rateCard(held, "review", today);
    expect(again.box).toBe(0);
    expect(again.due).toBe(today);
    expect(again.reviews).toBe(5);
  });
});

describe("draws and scoring", () => {
  it("keeps the published draw sizes", () => {
    const sum = (counts: Record<DomainId, number>) => Object.values(counts).reduce((total, value) => total + value, 0);
    expect(sum(FULL_DRAW)).toBe(125);
    expect(sum(QUICK_DRAW)).toBe(40);
    expect(sum(MIXED_DRAW)).toBe(20);
    expect(DOMAINS.reduce((total, domain) => total + domain.weight, 0)).toBe(100);
    for (const domain of DOMAINS) {
      expect(MIN_QUESTIONS[domain.id]).toBeGreaterThanOrEqual(FULL_DRAW[domain.id]);
    }
  });

  it("draws a full mock without duplicates or cross-domain fill", () => {
    const items = bank(20);
    const draw = drawMock(items, "full", () => 0.5);
    expect(draw.shortfall).toBe(false);
    expect(draw.ids.length).toBe(125);
    expect(new Set(draw.ids).size).toBe(125);
    for (const domain of DOMAINS) {
      const count = draw.ids.filter((id) => id.startsWith(`d${domain.id}-`)).length;
      expect(count).toBe(FULL_DRAW[domain.id]);
    }
  });

  it("reports a shortfall instead of borrowing from another domain", () => {
    const draw = drawByCounts(bank(1), FULL_DRAW, () => 0.2);
    expect(draw.shortfall).toBe(true);
    expect(draw.ids.length).toBe(8);
  });

  it("scores blanks as misses and keeps domain totals", () => {
    const items = [question("d1-0", 1, 1), question("d2-0", 2, 0)];
    const lookup = (id: string) => items.find((item) => item.id === id);
    const score = scoreAttempt(["d1-0", "d2-0"], [1, null], lookup);
    expect(score.correct).toBe(1);
    expect(score.answered).toBe(1);
    expect(score.total).toBe(2);
    expect(score.byDomain).toEqual([
      { domainId: 1, correct: 1, total: 1 },
      { domainId: 2, correct: 0, total: 1 },
    ]);
  });
});

describe("progress updates", () => {
  it("locks the first practice answer and counts it once", () => {
    const item = question("d1-0", 1, 2);
    let progress = emptyProgress();
    progress = {
      ...progress,
      active: createActive({
        kind: "practice",
        label: "test",
        questionIds: [item.id],
        endsAt: null,
        now: new Date("2026-06-01T12:00:00"),
      }),
    };
    progress = applyPracticeAnswer(progress, 0, 2, () => item, new Date("2026-06-01T12:00:00"));
    progress = applyPracticeAnswer(progress, 0, 0, () => item, new Date("2026-06-01T12:01:00"));
    expect(progress.questions[item.id]?.correct).toBe(1);
    expect(progress.questions[item.id]?.incorrect).toBe(0);
    expect(progress.questions[item.id]?.lastResult).toBe("correct");
    expect(progress.active?.revealed[0]).toBe(true);
    expect(progress.streak.current).toBe(1);
  });

  it("lets a mock answer change and grades blanks as incorrect once", () => {
    const item = question("d3-0", 3, 1);
    let progress: Progress = {
      ...emptyProgress(),
      active: createActive({
        kind: "mock",
        label: "Mock",
        questionIds: [item.id, "missing"],
        endsAt: new Date(Date.now() + 1000).toISOString(),
      }),
    };
    progress = applyMockChoice(progress, 0, 0);
    progress = applyMockChoice(progress, 0, 1);
    progress = applyMockGrade(progress, new Date("2026-07-02T00:00:00"), (id) => (id === item.id ? item : undefined));
    expect(progress.active).toBeNull();
    expect(progress.questions[item.id]?.correct).toBe(1);
    expect(progress.questions.missing?.incorrect ?? 0).toBe(0);
    progress = applyMockGrade(progress, new Date(), () => item);
    expect(progress.questions[item.id]?.correct).toBe(1);
    expect(progress.sessions).toHaveLength(1);
  });

  it("does not bump a streak when a practice session ends with no answers", () => {
    const progress = finishPractice({
      ...emptyProgress(),
      active: createActive({ kind: "practice", label: "x", questionIds: ["d1-0"], endsAt: null }),
    });
    expect(progress.streak.current).toBe(0);
    expect(progress.sessions).toHaveLength(1);
    expect(progress.active).toBeNull();
  });
});

describe("readiness", () => {
  it("weights a perfect domain by its exam share and leaves the rest at zero", () => {
    const items = Array.from({ length: 10 }, (_, index) => question(`d1-${index}`, 1, 0));
    const progress = emptyProgress();
    for (let index = 0; index < 5; index += 1) {
      progress.questions[items[index]!.id] = {
        correct: 1,
        incorrect: 0,
        lastResult: "correct",
        flagged: false,
        lastAnsweredAt: null,
      };
    }
    const stats = domainStats(progress, items);
    const domain = stats[0]!;
    expect(domain.accuracy).toBe(1);
    expect(domain.coverage).toBe(0.5);
    expect(domain.score).toBeCloseTo(0.875);
    expect(readiness(stats)).toBeCloseTo(14);
    expect(nextDomain(stats).domain.id).toBe(1);
  });

  it("recommends the least covered high-weight domain before anyone has five answers", () => {
    const items = [
      ...Array.from({ length: 4 }, (_, index) => question(`d1-${index}`, 1)),
      question("d8-0", 8),
    ];
    const progress = emptyProgress();
    for (const item of items) {
      if (item.domainId === 1) {
        progress.questions[item.id] = {
          correct: 1,
          incorrect: 0,
          lastResult: "correct",
          flagged: false,
          lastAnsweredAt: null,
        };
      }
    }
    const stats = domainStats(progress, items);
    expect(nextDomain(stats).domain.id).toBe(3);
  });
});

describe("storage", () => {
  it("round-trips progress and rejects a bad version", () => {
    const store = memory();
    const progress = emptyProgress("light");
    progress.streak = { current: 2, longest: 4, lastStudyDate: "2026-08-01" };
    expect(saveProgress(progress, store)).toBe(true);
    const parsed = parseProgress(JSON.parse(store.getItem("eight-domains.v1") ?? "null"));
    expect(parsed?.theme).toBe("light");
    expect(parsed?.streak.longest).toBe(4);
    expect(parseProgress({ version: 2 })).toBeNull();
  });

  it("drops a malformed active session and keeps the rest", () => {
    const parsed = parseProgress({
      version: 1,
      theme: "dark",
      streak: { current: 1, longest: 1, lastStudyDate: "2026-08-02" },
      questions: { "d1-001": { correct: 1, incorrect: 0, lastResult: "correct", flagged: true, lastAnsweredAt: null } },
      cards: {},
      sessions: [],
      active: { kind: "mock", questionIds: ["d1-001"], answers: [] },
    });
    expect(parsed?.active).toBeNull();
    expect(parsed?.questions["d1-001"]?.flagged).toBe(true);
  });
});

describe("section practice", () => {
  it("keeps a domain draw inside one section", () => {
    const items = [
      { ...question("a", 1), sectionId: "one" },
      { ...question("b", 1), sectionId: "two" },
      { ...question("c", 2), sectionId: "one" },
    ];
    expect(drawPractice("domain", items, emptyProgress(), () => 0, 1, "one")).toEqual(["a"]);
  });

  it("keeps the domain on a finished practice record", () => {
    const active = createActive({
      kind: "practice",
      label: "Domain 1",
      questionIds: ["d1-001"],
      endsAt: null,
      domainId: 1,
    });
    const finished = finishPractice({ ...emptyProgress(), active }, new Date("2026-08-03T12:00:00.000Z"));
    expect(finished.sessions[0]?.domainId).toBe(1);
    const stored = parseProgress(JSON.parse(JSON.stringify(finished)));
    expect(stored?.sessions[0]?.domainId).toBe(1);
    expect(stored?.active).toBeNull();
  });
});

describe("shuffle", () => {
  it("returns a copy and keeps every item", () => {
    const source = [1, 2, 3, 4, 5];
    let seed = 7;
    const rng = () => {
      seed = (seed * 17) % 100;
      return seed / 100;
    };
    const shuffled = shuffle(source, rng);
    expect(shuffled.slice().sort()).toEqual(source);
    expect(source).toEqual([1, 2, 3, 4, 5]);
  });
});
