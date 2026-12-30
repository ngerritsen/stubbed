import { format, formatDuration, type Duration } from "date-fns";

// No weeks: `intervalToDuration` never returns them.
const durationKeys: (keyof Duration)[] = [
  "years",
  "months",
  "days",
  "hours",
  "minutes",
  "seconds",
];

export const formatDurationAbbreviated = (duration: Duration) => {
  let keys: (keyof Duration)[] = [];

  for (let i = 0; i < durationKeys.length; i++) {
    const key = durationKeys[i];

    if (duration[key]) {
      keys = durationKeys.slice(i, i + 2);
      break;
    }
  }

  return formatDuration(duration, { format: keys }) || "less than a second";
};

/** Formats a date in local time, as expected by a `datetime-local` input. */
export const formatDateTimeInput = (date: Date) =>
  format(date, "yyyy-MM-dd'T'HH:mm");
