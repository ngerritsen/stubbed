import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatDuration } from "date-fns";
import type { Achievement, Rarity } from "../types.ts";
import HexBadge from "./HexBadge.tsx";

type Props = {
  achievement: Achievement;
};

const rarityClassNames: Record<Rarity, string> = {
  common: "text-common",
  uncommon: "text-uncommon",
  rare: "text-rare",
  epic: "text-epic",
  legendary: "text-legendary",
};

const AchievementBadge = ({ achievement }: Props) => (
  <div className="flex flex-col items-center text-center">
    <div className={`relative mb-3 ${rarityClassNames[achievement.rarity]}`}>
      <HexBadge />
      <FontAwesomeIcon
        icon={achievement.icon}
        size="xl"
        className="absolute inset-0 m-auto"
      />
    </div>
    <h3 className="font-bold font-display">{achievement.title}</h3>
    <p
      className={`text-sm capitalize ${rarityClassNames[achievement.rarity]}`}
    >
      {achievement.rarity}
    </p>
    <p className="text-sm text-muted">{formatDuration(achievement.time)}</p>
  </div>
);

export default AchievementBadge;
