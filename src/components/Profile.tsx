import { useCallback, useEffect, useRef, useState } from "react";
import { onSnapshot, doc, setDoc } from "firebase/firestore";
import { db } from "../db.ts";
import Input from "../components/Input.tsx";
import type { Profile as ProfileType } from "../types.ts";
import Button from "../components/Button.tsx";
import { intervalToDuration } from "date-fns";
import Card from "../components/Card.tsx";
import type { User } from "firebase/auth";
import { formatDurationAbbreviated } from "../utils/date.ts";
import Milestones from "./Milestones.tsx";
import Money from "./Money.tsx";

type Props = {
  user: User;
};

const REFRESH_TIME_MS = 10_000;

const Profile = ({ user }: Props) => {
  const [profile, setProfile] = useState<ProfileType | undefined>();
  const dateRef = useRef<HTMLInputElement>(null);
  const [currentDate, setCurrentDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    if (!user) return;

    return onSnapshot(doc(db, "profiles", user.uid), (doc) => {
      const data = doc.data();

      setProfile({ quitDate: data?.quitDate?.toDate() });
      setCurrentDate(new Date());
    });
  }, [user]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, REFRESH_TIME_MS);

    return () => clearInterval(interval);
  }, []);

  const onSaveQuitDate = useCallback(() => {
    if (!dateRef.current?.value || !user) return;

    const quitDate = new Date(dateRef.current?.value);

    setDoc(doc(db, "profiles", user.uid), { quitDate });
  }, [user]);

  if (!user || !currentDate) return null;

  if (!profile?.quitDate) {
    return (
      <div className="mx-auto max-w-md mt-48 flex flex-col gap-4">
        <h2 className="font-display font-bold text-3xl mb-2">Quit date</h2>
        <Input type="datetime-local" ref={dateRef} />
        <Button onClick={onSaveQuitDate}>Let's go!</Button>
      </div>
    );
  }

  const quitTime = intervalToDuration({
    start: profile.quitDate,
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
        <Milestones quitDate={profile.quitDate} currentDate={currentDate} />
        <Money quitDate={profile.quitDate} currentDate={currentDate} />
      </div>
    </div>
  );
};

export default Profile;
