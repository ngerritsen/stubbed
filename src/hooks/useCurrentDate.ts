import { useEffect, useState } from "react";

/** The current date, updated every `refreshMs` milliseconds. */
const useCurrentDate = (refreshMs: number) => {
  const [currentDate, setCurrentDate] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, refreshMs);

    return () => clearInterval(interval);
  }, [refreshMs]);

  return currentDate;
};

export default useCurrentDate;
