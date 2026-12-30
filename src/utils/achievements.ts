import { achievements } from "../constants/achievements";
import type { Achievement } from "../types";
import { getLastReachedIndex } from "./timeline";

const RECENT_COUNT = 3;

/** The last earned achievements, newest first. */
export const getRecentAchievements = (
  currentDate: Date,
  quitDate: Date,
): Achievement[] =>
  achievements
    .slice(0, getLastReachedIndex(achievements, currentDate, quitDate) + 1)
    .slice(-RECENT_COUNT)
    .reverse();

export const getNextAchievement = (
  currentDate: Date,
  quitDate: Date,
): Achievement | undefined =>
  achievements[getLastReachedIndex(achievements, currentDate, quitDate) + 1];
