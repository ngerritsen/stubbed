import { faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatDuration } from "date-fns";
import type { Achievement, Rarity } from "../types.ts";
import HexBadge from "./HexBadge.tsx";

type Props = {
  achievement: Achievement;
  earned: boolean;
};

const rarityClassNames: Record<Rarity, string> = {
  common: "text-common",
  uncommon: "text-uncommon",
  rare: "text-rare",
  epic: "text-epic",
  legendary: "text-legendary",
};

const AchievementBadge = ({ achievement, earned }: Props) => {
  const colorClassName = earned
    ? rarityClassNames[achievement.rarity]
    : "text-muted";

  return (
    <div className="flex flex-col items-center text-center">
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
    </div>
  );
};

export default AchievementBadge;
