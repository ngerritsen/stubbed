import { add, type Duration } from "date-fns";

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
