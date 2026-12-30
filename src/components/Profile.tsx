import { useEffect, useState } from "react";
import { intervalToDuration } from "date-fns";
import Card from "../components/Card.tsx";
import { formatDurationAbbreviated } from "../utils/date.ts";
import Milestones from "./Milestones.tsx";
import Money from "./Money.tsx";

type Props = {
  quitDate: Date;
};

const REFRESH_TIME_MS = 10_000;

const Profile = ({ quitDate }: Props) => {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, REFRESH_TIME_MS);

    return () => clearInterval(interval);
  }, []);

  const quitTime = intervalToDuration({
    start: quitDate,
    end: currentDate,
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <h2 className="uppercase text-sm text-muted mb-3">
            Time since last smoke
          </h2>
          <p className="font-bold text-4xl ">
            {formatDurationAbbreviated(quitTime)}
          </p>
        </Card>
        <Milestones quitDate={quitDate} currentDate={currentDate} />
        <Money quitDate={quitDate} currentDate={currentDate} />
      </div>
    </div>
  );
};

export default Profile;
