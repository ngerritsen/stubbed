import type { MouseEvent } from "react";
import useCurrentDate from "../hooks/useCurrentDate.ts";
import type { Profile as ProfileType } from "../types.ts";
import Achievements from "./Achievements.tsx";
import Milestones from "./Milestones.tsx";
import Money from "./Money.tsx";
import SmokeFreeTime from "./SmokeFreeTime.tsx";

type Props = {
  profile: ProfileType;
  quitDate: Date;
  onOpenSettings: (event: MouseEvent<HTMLButtonElement>) => void;
};

const REFRESH_TIME_MS = 10_000;

const Profile = ({ profile, quitDate, onOpenSettings }: Props) => {
  const currentDate = useCurrentDate(REFRESH_TIME_MS);

  return (
    <div className="grid lg:grid-cols-2 gap-4">
      <div className="lg:col-span-2">
        <SmokeFreeTime quitDate={quitDate} />
      </div>
      <Milestones quitDate={quitDate} currentDate={currentDate} />
      <Money
        profile={profile}
        quitDate={quitDate}
        currentDate={currentDate}
        onOpenSettings={onOpenSettings}
      />
      <div className="lg:col-span-2">
        <Achievements quitDate={quitDate} currentDate={currentDate} />
      </div>
    </div>
  );
};

export default Profile;
