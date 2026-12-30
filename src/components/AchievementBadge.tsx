import { faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatDuration } from "date-fns";
import { rarityClassNames } from "../constants/rarities.ts";
import type { Achievement } from "../types.ts";
import { formatTimeLeft, getProgress } from "../utils/timeline.ts";
import HexBadge from "./HexBadge.tsx";
import ProgressBar from "./ProgressBar.tsx";

type Props = {
  achievement: Achievement;
  earned: boolean;
  quitDate: Date;
  currentDate: Date;
  /** Smaller title, for narrow columns. */
  compact?: boolean;
};

const AchievementBadge = ({
  achievement,
  earned,
  quitDate,
  currentDate,
  compact,
}: Props) => {
  const colorClassName = earned
    ? rarityClassNames[achievement.rarity]
    : "text-muted";

  return (
    <div className="h-full flex flex-col items-center text-center">
      <div className={`relative mb-3 ${colorClassName}`}>
        <div className={earned ? undefined : "opacity-40"}>
          <HexBadge />
          <FontAwesomeIcon
            icon={achievement.icon}
            size="xl"
            className="absolute inset-0 m-auto"
          />
        </div>
        {!earned && (
          <div className="absolute -bottom-1 -right-1 flex items-center justify-center w-7 h-7 rounded-full bg-raised border border-line text-xs">
            <FontAwesomeIcon icon={faLock} />
          </div>
        )}
      </div>
      <h3
        className={`font-bold font-display ${compact ? "text-sm" : ""} ${earned ? "" : "text-muted"}`}
      >
        {achievement.title}
      </h3>
      {!earned && <p className="sr-only">Not earned yet</p>}
      <p className={`text-sm capitalize ${colorClassName}`}>
        {achievement.rarity}
      </p>
      <p className="text-sm text-muted">{formatDuration(achievement.time)}</p>
      {!earned && (
        <div className="w-24 max-w-full mt-auto">
          <ProgressBar
            value={getProgress(achievement.time, currentDate, quitDate)}
            label={`Progress to ${achievement.title}`}
            details={`${formatTimeLeft(achievement.time, currentDate, quitDate)} left`}
            className={rarityClassNames[achievement.rarity]}
          />
        </div>
      )}
    </div>
  );
};

export default AchievementBadge;
