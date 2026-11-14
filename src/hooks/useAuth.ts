import type { User } from "firebase/auth";
import { auth } from "../db.ts";
import { useEffect, useState } from "react";

const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [initialized, setInitialized] = useState(false);

  useEffect(
    () =>
      auth.onAuthStateChanged((user) => {
        setInitialized(true);
        setUser(user);
      }),
    [],
  );

  return { initialized, user };
};

export default useAuth;
