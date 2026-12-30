import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatDuration } from "date-fns";
import { getShownMilestones, type MilestoneStatus } from "../utils/milestones.ts";
import { formatTimeLeft, getProgress } from "../utils/timeline.ts";
import Card from "./Card";
import ProgressBar from "./ProgressBar.tsx";

type Props = {
  quitDate: Date;
  currentDate: Date;
};

const iconClassNames: Record<MilestoneStatus, string> = {
  reached: "w-8 h-8 border text-xs text-uncommon",
  current: "w-12 h-12 border-4 text-lg text-uncommon",
  next: "w-8 h-8 border border-line text-xs text-muted",
};

const titleClassNames: Record<MilestoneStatus, string> = {
  reached: "text-fg",
  current: "font-bold font-display text-2xl sm:text-3xl text-uncommon",
  next: "text-muted",
};

const statusLabels: Record<MilestoneStatus, string> = {
  reached: "Reached",
  current: "Current",
  next: "Next",
};

const Milestones = ({ quitDate, currentDate }: Props) => (
  <Card>
    <h2 className="uppercase text-sm text-muted mb-4">Body recovery</h2>
    <ol>
      {getShownMilestones(currentDate, quitDate).map(
        ({ milestone, status }) => (
          <li
            key={milestone.title}
            className="group relative flex gap-4 pb-6 last:pb-0"
          >
            <div className="absolute left-6 inset-y-0 w-px bg-line group-last:hidden" />
            <div className="relative shrink-0 w-12 flex justify-center items-start">
              <div
                className={`rounded-full bg-surface flex justify-center items-center ${iconClassNames[status]}`}
              >
                <FontAwesomeIcon
                  icon={status === "reached" ? faCheck : milestone.icon}
                />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div
                className={`flex flex-wrap items-center justify-between gap-x-4 ${status === "current" ? "min-h-12" : "min-h-8"}`}
              >
                <h3 className={titleClassNames[status]}>
                  <span className="sr-only">{statusLabels[status]}: </span>
                  {milestone.title}
                </h3>
                <span className="text-sm text-muted">
                  {formatDuration(milestone.time)}
                </span>
              </div>
              {status === "current" && (
                <p className="mt-1">{milestone.description}</p>
              )}
              {status === "next" && (
                <ProgressBar
                  value={getProgress(milestone.time, currentDate, quitDate)}
                  label={`Progress to ${milestone.title}`}
                  details={`${formatTimeLeft(milestone.time, currentDate, quitDate)} left`}
                  className="text-accent"
                />
              )}
            </div>
          </li>
        ),
      )}
    </ol>
  </Card>
);

export default Milestones;
