import { faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { add, formatDuration, intervalToDuration } from "date-fns";
import type { Achievement, Rarity } from "../types.ts";
import { getAchievementProgress } from "../utils/achievements.ts";
import { formatDurationAbbreviated } from "../utils/date.ts";
import HexBadge from "./HexBadge.tsx";
import ProgressBar from "./ProgressBar.tsx";

type Props = {
  achievement: Achievement;
  earned: boolean;
  quitDate: Date;
  currentDate: Date;
};

const rarityClassNames: Record<Rarity, string> = {
  common: "text-common",
  uncommon: "text-uncommon",
  rare: "text-rare",
  epic: "text-epic",
  legendary: "text-legendary",
};

const AchievementBadge = ({
  achievement,
  earned,
  quitDate,
  currentDate,
}: Props) => {
  const colorClassName = earned
    ? rarityClassNames[achievement.rarity]
    : "text-muted";
  const timeLeft = intervalToDuration({
    start: currentDate,
    end: add(quitDate, achievement.time),
  });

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
        className={`font-bold font-display lg:text-sm xl:text-base ${earned ? "" : "text-muted"}`}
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
            value={getAchievementProgress(achievement, currentDate, quitDate)}
            label={`Progress to ${achievement.title}`}
            details={`${formatDurationAbbreviated(timeLeft)} left`}
            className={rarityClassNames[achievement.rarity]}
          />
        </div>
      )}
    </div>
  );
};

export default AchievementBadge;
