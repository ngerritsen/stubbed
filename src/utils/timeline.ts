import { add, intervalToDuration, type Duration } from "date-fns";
import { formatDurationAbbreviated } from "./date";

/**
 * Index of the last item whose time has passed since the quit date, or -1.
 * Expects items ordered by time.
 */
export const getLastReachedIndex = (
  items: { time: Duration }[],
  currentDate: Date,
  quitDate: Date,
) => {
  let lastIndex = -1;

  for (let i = 0; i < items.length; i++) {
    if (currentDate < add(quitDate, items[i].time)) break;
    lastIndex = i;
  }

  return lastIndex;
};

/** Share of `time` that has passed since the quit date, from 0 to 1. */
export const getProgress = (
  time: Duration,
  currentDate: Date,
  quitDate: Date,
) => {
  const total = add(quitDate, time).getTime() - quitDate.getTime();
  const passed = currentDate.getTime() - quitDate.getTime();

  return Math.min(Math.max(passed / total, 0), 1);
};

/** Time left until `time` has passed since the quit date. */
export const formatTimeLeft = (
  time: Duration,
  currentDate: Date,
  quitDate: Date,
) =>
  formatDurationAbbreviated(
    intervalToDuration({ start: currentDate, end: add(quitDate, time) }),
  );
