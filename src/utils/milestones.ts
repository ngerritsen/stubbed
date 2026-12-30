import { milestones } from "../constants/milestones";
import type { Milestone } from "../types";
import { getLastReachedIndex } from "./timeline";

export type MilestoneStatus = "reached" | "current" | "next";

/** The previous, current and next milestone, as far as they exist. */
export const getShownMilestones = (
  currentDate: Date,
  quitDate: Date,
): { milestone: Milestone; status: MilestoneStatus }[] => {
  const currentIndex = getLastReachedIndex(milestones, currentDate, quitDate);
  const start = Math.max(currentIndex - 1, 0);

  return milestones.slice(start, currentIndex + 2).map((milestone, i) => {
    const index = start + i;

    if (index > currentIndex) return { milestone, status: "next" };
    if (index === currentIndex) return { milestone, status: "current" };
    return { milestone, status: "reached" };
  });
};
