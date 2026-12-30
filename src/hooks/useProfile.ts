import type { User } from "firebase/auth";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { useCallback, useEffect, useRef, useState } from "react";
import { db } from "../db.ts";
import type { Profile } from "../types.ts";

const useProfile = (user: User | null) => {
  const uid = user?.uid;
  const [snapshot, setSnapshot] = useState<
    { uid: string; profile: Profile } | undefined
  >();
  const [failedSave, setFailedSave] = useState<
    { uid: string; changes: Profile } | undefined
  >();
  const latestSave = useRef(0);

  const dismissFailedSave = useCallback(() => setFailedSave(undefined), []);

  // Forget failed and pending saves when the user logs out.
  useEffect(
    () => () => {
      latestSave.current++;
      setFailedSave(undefined);
    },
    [uid],
  );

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

      const save = ++latestSave.current;

      setFailedSave(undefined);
      setDoc(doc(db, "profiles", uid), changes, { merge: true }).catch(
        (error) => {
          console.log(error);

          // A newer save replaces all values of this one.
          if (save === latestSave.current) setFailedSave({ uid, changes });
        },
      );
    },
    [uid],
  );

  // Ignore a snapshot that belongs to a previously logged in user.
  const profile = snapshot?.uid === uid ? snapshot?.profile : undefined;

  const failedChanges =
    failedSave?.uid === uid ? failedSave?.changes : undefined;

  return {
    loaded: profile !== undefined,
    profile,
    saveProfile,
    saveFailed: failedChanges !== undefined,
    retrySave: () => failedChanges && saveProfile(failedChanges),
    dismissFailedSave,
  };
};

export default useProfile;
