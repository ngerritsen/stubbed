import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  format,
  formatDuration,
  type Duration,
} from "date-fns";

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

/** Splits a duration into clock texts such as "2mo 4d" and "03:12:45". */
export const formatClock = ({
  years = 0,
  months = 0,
  days = 0,
  hours = 0,
  minutes = 0,
  seconds = 0,
}: Duration) => {
  const date = [
    years && `${years}y`,
    (years || months) && `${months}mo`,
    (years || months || days) && `${days}d`,
  ];
  const time = [hours, minutes, seconds].map((part) =>
    String(part).padStart(2, "0"),
  );

  return { date: date.filter(Boolean).join(" "), time: time.join(":") };
};

/** Full days between two dates, or hours or minutes if there are none yet. */
export const getLargestUnit = (start: Date, end: Date) => {
  const days = differenceInDays(end, start);
  const hours = differenceInHours(end, start);
  const [count, unit] = days
    ? [days, "day"]
    : hours
      ? [hours, "hour"]
      : [differenceInMinutes(end, start), "minute"];

  return { count, unit: count === 1 ? unit : `${unit}s` };
};

/** Formats a date in local time, as expected by a `datetime-local` input. */
export const formatDateTimeInput = (date: Date) =>
  format(date, "yyyy-MM-dd'T'HH:mm");
