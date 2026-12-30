import { getShownAchievements } from "../utils/achievements.ts";
import AchievementBadge from "./AchievementBadge.tsx";
import Card from "./Card";

type Props = {
  quitDate: Date;
  currentDate: Date;
};

const Achievements = ({ quitDate, currentDate }: Props) => {
  const shownAchievements = getShownAchievements(currentDate, quitDate);

  return (
    <Card>
      <h2 className="uppercase text-sm text-muted mb-3">Achievements</h2>
      <ul className="grid grid-cols-2 sm:grid-cols-4 gap-x-2 gap-y-6">
        {shownAchievements.map(({ achievement, earned }) => (
          <li key={achievement.title}>
            <AchievementBadge
              achievement={achievement}
              earned={earned}
              quitDate={quitDate}
              currentDate={currentDate}
            />
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default Achievements;
