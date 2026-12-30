import { add } from "date-fns";
import { achievements } from "../constants/achievements";
import type { Achievement } from "../types";
import { getLastReachedIndex } from "./timeline";

const SHOWN_COUNT = 4;
const SHOWN_EARNED_COUNT = 3;

/**
 * The last earned achievements followed by the next ones to earn, shortest time
 * first. Always returns `SHOWN_COUNT` achievements.
 */
export const getShownAchievements = (
  currentDate: Date,
  quitDate: Date,
): { achievement: Achievement; earned: boolean }[] => {
  const earnedCount =
    getLastReachedIndex(achievements, currentDate, quitDate) + 1;
  const start = Math.min(
    Math.max(earnedCount - SHOWN_EARNED_COUNT, 0),
    achievements.length - SHOWN_COUNT,
  );

  return achievements
    .slice(start, start + SHOWN_COUNT)
    .map((achievement, i) => ({
      achievement,
      earned: start + i < earnedCount,
    }));
};

/** Share of an achievement's time passed since the quit date, from 0 to 1. */
export const getAchievementProgress = (
  achievement: Achievement,
  currentDate: Date,
  quitDate: Date,
) => {
  const total = add(quitDate, achievement.time).getTime() - quitDate.getTime();
  const passed = currentDate.getTime() - quitDate.getTime();

  return Math.min(Math.max(passed / total, 0), 1);
};
