import type { User } from "firebase/auth";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { useCallback, useEffect, useState } from "react";
import { db } from "../db.ts";
import type { Profile } from "../types.ts";

const useProfile = (user: User | null) => {
  const uid = user?.uid;
  const [snapshot, setSnapshot] = useState<
    { uid: string; profile: Profile } | undefined
  >();

  useEffect(() => {
    if (!uid) return;

    return onSnapshot(
      doc(db, "profiles", uid),
      (doc) => {
        const data = doc.data();

        setSnapshot({
          uid,
          profile: {
            quitDate: data?.quitDate?.toDate(),
            cigarettesPerDay: data?.cigarettesPerDay,
            cigarettesPerPack: data?.cigarettesPerPack,
            packPrice: data?.packPrice,
            currency: data?.currency,
          },
        });
      },
      (error) => {
        console.log(error);
      },
    );
  }, [uid]);

  // Not awaited by callers: Firestore applies the write locally right away, and
  // the promise does not settle while offline.
  const saveProfile = useCallback(
    (changes: Profile) => {
      if (!uid) return;

      setDoc(doc(db, "profiles", uid), changes, { merge: true }).catch(
        (error) => {
          console.log(error);
        },
      );
    },
    [uid],
  );

  // Ignore a snapshot that belongs to a previously logged in user.
  const profile = snapshot?.uid === uid ? snapshot?.profile : undefined;

  return { loaded: profile !== undefined, profile, saveProfile };
};

export default useProfile;
