import { add, formatDuration, intervalToDuration } from "date-fns";
import { milestones } from "../constants/milestones";
import type { Milestone } from "../types";

export const getCurrentMilestoneIndex = (quitDate: Date) => {
  const currentDate = new Date();
  let currentIndex = -1;

  for (let i = 0; i < milestones.length; i++) {
    const milestoneDate = add(quitDate, milestones[i].time);
    if (currentDate < milestoneDate) break;
    currentIndex = i;
  }

  return currentIndex;
};

export const getCurrentMilestone = (quitDate: Date): Milestone | undefined =>
  milestones[getCurrentMilestoneIndex(quitDate)];

export const getNextMilestone = (quitDate: Date): Milestone | undefined =>
  milestones[getCurrentMilestoneIndex(quitDate) + 1];
