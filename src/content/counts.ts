import type { DomainId } from "../types";

export const MIN_QUESTIONS: Record<DomainId, number> = {
  1: 80,
  2: 80,
  3: 80,
  4: 80,
  5: 80,
  6: 80,
  7: 80,
  8: 80,
};

export const MIN_CARDS = 10;

/** Per-section card floor for domains that have been deepened. Others stay at MIN_CARDS. */
export const SECTION_CARD_FLOOR: Partial<Record<DomainId, number>> = {
  1: 8,
  2: 8,
  3: 8,
  4: 8,
  5: 8,
  6: 8,
  7: 8,
  8: 8,
};

/** Weighted 125-question draw. Sum is 125. */
export const FULL_DRAW: Record<DomainId, number> = {
  1: 20,
  2: 13,
  3: 16,
  4: 16,
  5: 16,
  6: 15,
  7: 16,
  8: 13,
};

/** Same weights, scaled to 40. Sum is 40. */
export const QUICK_DRAW: Record<DomainId, number> = {
  1: 6,
  2: 4,
  3: 5,
  4: 5,
  5: 5,
  6: 5,
  7: 5,
  8: 5,
};

/** Mixed practice set. Sum is 20. */
export const MIXED_DRAW: Record<DomainId, number> = {
  1: 3,
  2: 2,
  3: 3,
  4: 2,
  5: 3,
  6: 2,
  7: 3,
  8: 2,
};

export const FULL_SECONDS = 3 * 60 * 60;
export const QUICK_SECONDS = 58 * 60;

export const DOMAIN_IDS: DomainId[] = [1, 2, 3, 4, 5, 6, 7, 8];
