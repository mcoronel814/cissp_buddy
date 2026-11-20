import type { CardStat, Flashcard, Progress } from "../types";
import { addDays, localDate } from "./dates";
import { shuffle } from "./shuffle";
import { bumpStreak } from "./streak";

export function rateCard(stat: CardStat | undefined, rating: "knew" | "review", today: string): CardStat {
  const reviews = (stat?.reviews ?? 0) + 1;
  if (rating === "review") {
    return { box: 0, lastRating: "review", due: today, reviews };
  }
  const nextBox = Math.min(3, (stat?.box ?? 0) + 1) as 0 | 1 | 2 | 3;
  const offset = nextBox === 1 ? 1 : nextBox === 2 ? 3 : 7;
  return { box: nextBox, lastRating: "knew", due: addDays(today, offset), reviews };
}

export function isDue(stat: CardStat | undefined, today: string): boolean {
  if (!stat) return false;
  if (stat.box === 0) return true;
  return stat.due != null && stat.due <= today;
}

export function orderCards(
  cards: Flashcard[],
  stats: Record<string, CardStat>,
  today: string,
  rng: () => number,
): Flashcard[] {
  const due: Flashcard[] = [];
  const fresh: Flashcard[] = [];
  const later: Flashcard[] = [];
  for (const card of cards) {
    const stat = stats[card.id];
    if (!stat) fresh.push(card);
    else if (isDue(stat, today)) due.push(card);
    else later.push(card);
  }
  return [...shuffle(due, rng), ...shuffle(fresh, rng), ...shuffle(later, rng)];
}

export function applyCardRating(
  progress: Progress,
  cardId: string,
  rating: "knew" | "review",
  now = new Date(),
): Progress {
  const today = localDate(now);
  return {
    ...progress,
    cards: {
      ...progress.cards,
      [cardId]: rateCard(progress.cards[cardId], rating, today),
    },
    streak: bumpStreak(progress.streak, today),
  };
}
