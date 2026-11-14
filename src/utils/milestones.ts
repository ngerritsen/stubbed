import { add } from "date-fns";
import { milestones } from "../constants/milestones";
import type { Milestone } from "../types";

export const getCurrentMilestoneIndex = (currentDate: Date, quitDate: Date) => {
  let currentIndex = -1;

  for (let i = 0; i < milestones.length; i++) {
    const milestoneDate = add(quitDate, milestones[i].time);
    if (currentDate < milestoneDate) break;
    currentIndex = i;
  }

  return currentIndex;
};

export const getCurrentMilestone = (
  currentDate: Date,
  quitDate: Date,
): Milestone | undefined =>
  milestones[getCurrentMilestoneIndex(currentDate, quitDate)];

export const getNextMilestone = (
  currentDate: Date,
  quitDate: Date,
): Milestone | undefined =>
  milestones[getCurrentMilestoneIndex(currentDate, quitDate) + 1];
