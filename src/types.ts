import type { IconDefinition } from "@fortawesome/free-solid-svg-icons";
import type { Duration } from "date-fns";

export type Milestone = {
  time: Duration;
  title: string;
  description: string;
  source: string;
  icon: IconDefinition;
};

export type Rarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

export type Achievement = {
  time: Duration;
  title: string;
  rarity: Rarity;
  icon: IconDefinition;
};

export type SmokingCosts = {
  cigarettesPerDay: number;
  cigarettesPerPack: number;
  packPrice: number;
};

export type Profile = Partial<SmokingCosts> & {
  quitDate?: Date;
  /** ISO 4217 code of the currency `packPrice` is in. */
  currency?: string;
};
