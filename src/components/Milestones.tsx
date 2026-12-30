import { useRef, useState } from "react";
import { getMilestones, getShownMilestones } from "../utils/milestones.ts";
import Card from "./Card";
import Dialog from "./Dialog.tsx";
import MilestoneTimeline from "./MilestoneTimeline.tsx";
import ViewAllHeader from "./ViewAllHeader.tsx";

type Props = {
  quitDate: Date;
  currentDate: Date;
};

const Milestones = ({ quitDate, currentDate }: Props) => {
  const [dialogOpen, setDialogOpen] = useState(false);
  const viewAllRef = useRef<HTMLButtonElement>(null);
  const currentRef = useRef<HTMLLIElement>(null);
  const allMilestones = getMilestones(currentDate, quitDate);
  const reachedCount = allMilestones.filter(
    ({ status }) => status === "reached" || status === "current",
  ).length;
  const reachedText = `${reachedCount} of ${allMilestones.length} reached`;

  return (
    <Card>
      <ViewAllHeader
        title="Body recovery"
        subtitle={reachedText}
        buttonRef={viewAllRef}
        buttonLabel="View all milestones"
        onViewAll={() => setDialogOpen(true)}
      />
      <MilestoneTimeline
        milestones={getShownMilestones(currentDate, quitDate)}
        quitDate={quitDate}
        currentDate={currentDate}
      />
      <Dialog
        open={dialogOpen}
        title="Body recovery"
        subtitle={reachedText}
        openerRef={viewAllRef}
        scrollToRef={currentRef}
        onClose={() => setDialogOpen(false)}
      >
        <MilestoneTimeline
          milestones={allMilestones}
          quitDate={quitDate}
          currentDate={currentDate}
          currentRef={currentRef}
          detailed
        />
      </Dialog>
    </Card>
  );
};

export default Milestones;
