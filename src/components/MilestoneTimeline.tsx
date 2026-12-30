import {
  faArrowUpRightFromSquare,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { formatDuration } from "date-fns";
import type { Ref } from "react";
import type { MilestoneStatus, MilestoneWithStatus } from "../utils/milestones.ts";
import { formatTimeLeft, getProgress } from "../utils/timeline.ts";
import ProgressBar from "./ProgressBar.tsx";

type Props = {
  milestones: MilestoneWithStatus[];
  quitDate: Date;
  currentDate: Date;
  /** Shows every description, sources, and how far along the line is. */
  detailed?: boolean;
  currentRef?: Ref<HTMLLIElement>;
};

const iconClassNames: Record<MilestoneStatus, string> = {
  reached: "w-8 h-8 border text-xs text-uncommon",
  current: "w-12 h-12 border-4 text-lg text-uncommon",
  next: "w-8 h-8 border border-line text-xs text-muted",
  upcoming: "w-8 h-8 border border-line text-xs text-muted",
};

const titleClassNames: Record<MilestoneStatus, string> = {
  reached: "text-fg",
  current: "font-bold font-display text-2xl sm:text-3xl text-uncommon",
  next: "text-muted",
  upcoming: "text-muted",
};

const statusLabels: Record<MilestoneStatus, string> = {
  reached: "Reached",
  current: "Current",
  next: "Next",
  upcoming: "Upcoming",
};

const MilestoneTimeline = ({
  milestones,
  quitDate,
  currentDate,
  detailed,
  currentRef,
}: Props) => (
  <ol>
    {milestones.map(({ milestone, status }) => {
      const reached = status === "reached" || status === "current";
      const lineCompleted = detailed && status === "reached";

      return (
        <li
          key={milestone.title}
          ref={status === "current" ? currentRef : undefined}
          className="group relative flex gap-4 pb-6 last:pb-0"
        >
          <div
            className={`absolute left-6 inset-y-0 w-px group-last:hidden ${lineCompleted ? "bg-uncommon" : "bg-line"}`}
          />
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
            {status === "next" && (
              <ProgressBar
                value={getProgress(milestone.time, currentDate, quitDate)}
                label={`Progress to ${milestone.title}`}
                details={`${formatTimeLeft(milestone.time, currentDate, quitDate)} left`}
                className="text-accent"
              />
            )}
            {(detailed || status === "current") && (
              <p className={`mt-1 ${reached ? "" : "text-muted"}`}>
                {milestone.description}
              </p>
            )}
            {detailed && milestone.source && (
              <a
                href={milestone.source}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 py-2 text-sm text-muted underline hover:text-fg"
              >
                <span>
                  Source
                  <span className="sr-only">
                    {" "}
                    of {milestone.title}, opens in a new tab
                  </span>
                </span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} size="xs" />
              </a>
            )}
          </div>
        </li>
      );
    })}
  </ol>
);

export default MilestoneTimeline;
