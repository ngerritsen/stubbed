import { getCurrentMilestone, getNextMilestone } from "../utils/milestones.ts";
import { add, intervalToDuration } from "date-fns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Card from "./Card";
import { formatDurationAbbreviated } from "../utils/date.ts";

type Props = {
  quitDate: Date;
  currentDate: Date;
};

const Milestones = ({ quitDate, currentDate }: Props) => {
  const currentMilestone = getCurrentMilestone(currentDate, quitDate);
  const nextMilestone = getNextMilestone(currentDate, quitDate);

  return (
    <Card>
      <h2 className="uppercase text-sm text-muted mb-3">Current milestone</h2>
      {currentMilestone && (
        <div>
          <h3 className="font-bold font-display text-4xl mb-3 flex items-center text-uncommon">
            <div className="rounded-full border-4 w-12 h-12 inline-flex justify-center items-center mr-3 text-sm">
              <FontAwesomeIcon icon={currentMilestone.icon} size="lg" />
            </div>
            {currentMilestone.title}
          </h3>
          <p>{currentMilestone.description}</p>
        </div>
      )}
      {nextMilestone && (
        <p className="font-bold text-muted mt-6">
          Next milestone: {nextMilestone.title} in{" "}
          {formatDurationAbbreviated(
            intervalToDuration({
              start: currentDate,
              end: add(quitDate, nextMilestone.time),
            }),
          )}
        </p>
      )}
    </Card>
  );
};

export default Milestones;
