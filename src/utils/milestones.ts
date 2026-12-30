import { milestones } from "../constants/milestones";
import type { Milestone } from "../types";
import { getLastReachedIndex } from "./timeline";

export type MilestoneStatus = "reached" | "current" | "next" | "upcoming";

export type MilestoneWithStatus = {
  milestone: Milestone;
  status: MilestoneStatus;
};

const getStatus = (index: number, currentIndex: number): MilestoneStatus => {
  if (index < currentIndex) return "reached";
  if (index === currentIndex) return "current";
  if (index === currentIndex + 1) return "next";
  return "upcoming";
};

/** All milestones, shortest time first. */
export const getMilestones = (
  currentDate: Date,
  quitDate: Date,
): MilestoneWithStatus[] => {
  const currentIndex = getLastReachedIndex(milestones, currentDate, quitDate);

  return milestones.map((milestone, i) => ({
    milestone,
    status: getStatus(i, currentIndex),
  }));
};

/** The previous, current and next milestone, as far as they exist. */
export const getShownMilestones = (
  currentDate: Date,
  quitDate: Date,
): MilestoneWithStatus[] => {
  const currentIndex = getLastReachedIndex(milestones, currentDate, quitDate);

  return getMilestones(currentDate, quitDate).slice(
    Math.max(currentIndex - 1, 0),
    currentIndex + 2,
  );
};
