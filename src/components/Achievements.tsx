import { useRef, useState } from "react";
import {
  getAchievements,
  getShownAchievements,
} from "../utils/achievements.ts";
import AchievementBadge from "./AchievementBadge.tsx";
import Button from "./Button.tsx";
import Card from "./Card";
import Dialog from "./Dialog.tsx";

type Props = {
  quitDate: Date;
  currentDate: Date;
};

const Achievements = ({ quitDate, currentDate }: Props) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const viewAllRef = useRef<HTMLButtonElement>(null);
  const allAchievements = getAchievements(currentDate, quitDate);
  const shownAchievements = getShownAchievements(currentDate, quitDate);
  const earnedCount = allAchievements.filter(({ earned }) => earned).length;
  const earnedText = `${earnedCount} of ${allAchievements.length} earned`;

  return (
    <Card>
      <div className="flex items-center justify-between gap-3 -mt-3 mb-1">
        <div className="flex flex-wrap items-baseline gap-x-3">
          <h2 className="uppercase text-sm text-muted">Achievements</h2>
          <p className="text-sm text-muted">{earnedText}</p>
        </div>
        <Button
          ref={viewAllRef}
          variant="text"
          label="View all achievements"
          onClick={() => setDialogOpen(true)}
        >
          View all
        </Button>
      </div>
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
      <Dialog
        open={dialogOpen}
        title="Achievements"
        subtitle={earnedText}
        openerRef={viewAllRef}
        onClose={() => setDialogOpen(false)}
      >
        <ul className="grid grid-cols-3 sm:grid-cols-5 gap-x-2 gap-y-6">
          {allAchievements.map(({ achievement, earned }) => (
            <li key={achievement.title}>
              <AchievementBadge
                achievement={achievement}
                earned={earned}
                quitDate={quitDate}
                currentDate={currentDate}
                compact
              />
            </li>
          ))}
        </ul>
      </Dialog>
    </Card>
  );
};

export default Achievements;
