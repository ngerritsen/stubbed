import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import type { Duration } from "date-fns";

export type Milestone = {
  time: Duration;
  title: string;
  description: string;
  source: string;
  icon: IconDefinition;
};

export type Profile = { quitDate?: Date };
