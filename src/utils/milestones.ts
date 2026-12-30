import { milestones } from "../constants/milestones";
import type { Milestone } from "../types";
import { getLastReachedIndex } from "./timeline";

export const getCurrentMilestone = (
  currentDate: Date,
  quitDate: Date,
): Milestone | undefined =>
  milestones[getLastReachedIndex(milestones, currentDate, quitDate)];

export const getNextMilestone = (
  currentDate: Date,
  quitDate: Date,
): Milestone | undefined =>
  milestones[getLastReachedIndex(milestones, currentDate, quitDate) + 1];
