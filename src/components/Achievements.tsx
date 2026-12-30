import { add, intervalToDuration } from "date-fns";
import {
  getNextAchievement,
  getRecentAchievements,
} from "../utils/achievements.ts";
import { formatDurationAbbreviated } from "../utils/date.ts";
import AchievementBadge from "./AchievementBadge.tsx";
import Card from "./Card";

type Props = {
  quitDate: Date;
  currentDate: Date;
};

const Achievements = ({ quitDate, currentDate }: Props) => {
  const recentAchievements = getRecentAchievements(currentDate, quitDate);
  const nextAchievement = getNextAchievement(currentDate, quitDate);

  return (
    <Card>
      <h2 className="uppercase text-sm text-muted mb-3">Achievements</h2>
      {recentAchievements.length > 0 && (
        <ul className="grid grid-cols-3 gap-2">
          {recentAchievements.map((achievement) => (
            <li key={achievement.title}>
              <AchievementBadge achievement={achievement} />
            </li>
          ))}
        </ul>
      )}
      {nextAchievement && (
        <p className="font-bold text-muted mt-6">
          Next achievement: {nextAchievement.title} in{" "}
          {formatDurationAbbreviated(
            intervalToDuration({
              start: currentDate,
              end: add(quitDate, nextAchievement.time),
            }),
          )}
        </p>
      )}
    </Card>
  );
};

export default Achievements;
