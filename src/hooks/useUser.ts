import type { User } from "firebase/auth";
import { auth } from "../db.ts";
import { useEffect, useState } from "react";

const useUser = () => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(
    () =>
      auth.onAuthStateChanged((user) => {
        setUser(user);
      }),
    [],
  );

  return user;
};

export default useUser;
