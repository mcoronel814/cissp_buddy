import type { Streak } from "../types";
import { daysBetween } from "./dates";

export function bumpStreak(streak: Streak, today: string): Streak {
  if (streak.lastStudyDate === today) return streak;
  const current =
    streak.lastStudyDate && daysBetween(streak.lastStudyDate, today) === 1
      ? streak.current + 1
      : 1;
  return {
    current,
    longest: Math.max(streak.longest, current),
    lastStudyDate: today,
  };
}

/** A streak stays alive through today if the last study day was today or yesterday. */
export function effectiveStreak(streak: Streak, today: string): Streak {
  if (!streak.lastStudyDate) {
    return { current: 0, longest: streak.longest, lastStudyDate: null };
  }
  const gap = daysBetween(streak.lastStudyDate, today);
  if (gap === 0 || gap === 1) return streak;
  return { current: 0, longest: streak.longest, lastStudyDate: streak.lastStudyDate };
}
