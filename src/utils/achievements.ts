import { achievements } from "../constants/achievements";
import type { Achievement } from "../types";
import { getLastReachedIndex } from "./timeline";

const SHOWN_COUNT = 4;
const SHOWN_EARNED_COUNT = 3;

type AchievementStatus = { achievement: Achievement; earned: boolean };

/** All achievements, shortest time first. */
export const getAchievements = (
  currentDate: Date,
  quitDate: Date,
): AchievementStatus[] => {
  const lastEarnedIndex = getLastReachedIndex(
    achievements,
    currentDate,
    quitDate,
  );

  return achievements.map((achievement, i) => ({
    achievement,
    earned: i <= lastEarnedIndex,
  }));
};

/**
 * The last earned achievements followed by the next ones to earn, shortest time
 * first. Always returns `SHOWN_COUNT` achievements.
 */
export const getShownAchievements = (
  currentDate: Date,
  quitDate: Date,
): AchievementStatus[] => {
  const all = getAchievements(currentDate, quitDate);
  const earnedCount = all.filter(({ earned }) => earned).length;
  const start = Math.min(
    Math.max(earnedCount - SHOWN_EARNED_COUNT, 0),
    all.length - SHOWN_COUNT,
  );

  return all.slice(start, start + SHOWN_COUNT);
};

export const getNextAchievement = (
  currentDate: Date,
  quitDate: Date,
): Achievement | undefined =>
  achievements[getLastReachedIndex(achievements, currentDate, quitDate) + 1];
