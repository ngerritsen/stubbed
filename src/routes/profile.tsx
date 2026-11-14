import { createFileRoute } from "@tanstack/react-router";
import useUser from "../hooks/useUser";
import { useCallback, useEffect, useRef, useState } from "react";
import { onSnapshot, doc, setDoc } from "firebase/firestore";
import { db } from "../db.ts";
import Input from "../components/Input.tsx";
import type { Profile } from "../types.ts";
import Button from "../components/Button.tsx";
import { getCurrentMilestone, getNextMilestone } from "../utils/milestones.ts";
import { add, formatDuration, intervalToDuration } from "date-fns";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Card from "../components/Card.tsx";

export const Route = createFileRoute("/profile")({
  component: Profile,
});

function Profile() {
  const user = useUser();
  const [profile, setProfile] = useState<Profile | undefined>();
  const [initialized, setInitialized] = useState(false);
  const dateRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!user) return;

    return onSnapshot(doc(db, "profiles", user.uid), (doc) => {
      setInitialized(true);
      const data = doc.data();
      setProfile({ quitDate: data?.quitDate?.toDate() });
    });
  }, [user]);

  const onSaveQuiteDate = useCallback(() => {
    if (!dateRef.current?.value || !user) return;

    const quitDate = new Date(dateRef.current?.value);

    setDoc(doc(db, "profiles", user.uid), { quitDate });
  }, [user]);

  if (!user || !initialized) return null;

  if (!profile?.quitDate) {
    return (
      <div className="mx-auto max-w-md mt-48 flex flex-col gap-4">
        <h2 className="font-display font-bold text-3xl mb-2">Quit date</h2>
        <Input type="datetime-local" ref={dateRef} />
        <Button onClick={onSaveQuiteDate}>Let's go!</Button>
      </div>
    );
  }

  const currentMilestone = getCurrentMilestone(profile.quitDate);
  const nextMilestone = getNextMilestone(profile.quitDate);
  const quitTime = intervalToDuration({
    start: profile.quitDate,
    end: new Date(),
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="grid lg:grid-cols-2 gap-4">
        <Card>
          <h2 className="uppercase text-sm text-muted mb-3">
            Current milestone
          </h2>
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
              {formatDuration(
                intervalToDuration({
                  start: new Date(),
                  end: add(profile.quitDate, nextMilestone.time),
                }),
                {
                  format: [
                    "years",
                    "months",
                    "weeks",
                    "days",
                    "hours",
                    "minutes",
                  ],
                },
              )}
            </p>
          )}
        </Card>

        <Card>
          <h2 className="uppercase text-sm text-muted mb-1">Quit for</h2>
          <p className="font-bold text-2xl font-display">
            {formatDuration(quitTime, {
              format: ["years", "months", "weeks", "days", "hours", "minutes"],
            })}
          </p>
        </Card>
      </div>
    </div>
  );
}
