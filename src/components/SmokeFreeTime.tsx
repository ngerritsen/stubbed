import { intervalToDuration } from "date-fns";
import { rarityClassNames } from "../constants/rarities.ts";
import useCurrentDate from "../hooks/useCurrentDate.ts";
import { getNextAchievement } from "../utils/achievements.ts";
import {
  formatClock,
  formatDurationAbbreviated,
  getLargestUnit,
} from "../utils/date.ts";
import { formatTimeLeft, getProgress } from "../utils/timeline.ts";
import Card from "./Card.tsx";
import ProgressRing from "./ProgressRing.tsx";

type Props = {
  quitDate: Date;
};

const REFRESH_TIME_MS = 1000;

const SmokeFreeTime = ({ quitDate }: Props) => {
  // Its own clock, so only this card renders every second.
  const currentDate = useCurrentDate(REFRESH_TIME_MS);
  const duration = intervalToDuration({ start: quitDate, end: currentDate });
  const clock = formatClock(duration);
  const { count, unit } = getLargestUnit(quitDate, currentDate);
  const nextAchievement = getNextAchievement(currentDate, quitDate);

  return (
    <Card>
      <div className="flex items-center sm:justify-center gap-4 sm:gap-8 sm:py-4">
        <ProgressRing
          value={
            nextAchievement
              ? getProgress(nextAchievement.time, currentDate, quitDate)
              : 1
          }
        >
          <span className="font-bold text-2xl sm:text-4xl tabular-nums">
            {count}
          </span>
          <span className="uppercase text-xs text-muted">{unit}</span>
        </ProgressRing>
        <div>
          <h2 className="uppercase text-sm text-muted mb-1 sm:mb-2">
            Time since last smoke
          </h2>
          <p
            aria-hidden="true"
            className="flex flex-wrap gap-x-3 font-bold text-2xl sm:text-5xl tabular-nums"
          >
            {clock.date && <span>{clock.date}</span>}
            <span>{clock.time}</span>
          </p>
          <p className="sr-only">{formatDurationAbbreviated(duration)}</p>
          {nextAchievement && (
            <p className="text-sm sm:text-base text-muted mt-1 sm:mt-3">
              {formatTimeLeft(nextAchievement.time, currentDate, quitDate)} to{" "}
              <span
                className={`font-bold font-display ${rarityClassNames[nextAchievement.rarity]}`}
              >
                {nextAchievement.title}
              </span>
            </p>
          )}
        </div>
      </div>
    </Card>
  );
};

export default SmokeFreeTime;
