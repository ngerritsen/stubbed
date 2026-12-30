import type { Profile } from "../types.ts";

export type ProfileErrors = Partial<Record<keyof Profile, string>>;

const isCount = (value: string) =>
  Number.isInteger(Number(value)) && Number(value) >= 1;

const isPrice = (value: string) =>
  value !== "" && Number.isFinite(Number(value)) && Number(value) >= 0;

/** Validates the profile form. Returns all errors, or the profile to save. */
export const parseProfileForm = (
  data: FormData,
): { errors: ProfileErrors; profile?: undefined } | { profile: Profile } => {
  const get = (name: keyof Profile) => String(data.get(name) ?? "");
  const errors: ProfileErrors = {};
  const quitDate = new Date(get("quitDate"));

  if (!get("quitDate")) {
    errors.quitDate = "Enter the date and time you quit.";
  } else if (quitDate > new Date()) {
    errors.quitDate = "Your quit date can't be in the future.";
  }

  if (!isCount(get("cigarettesPerDay"))) {
    errors.cigarettesPerDay = "Enter a whole number of 1 or more.";
  }

  if (!isCount(get("cigarettesPerPack"))) {
    errors.cigarettesPerPack = "Enter a whole number of 1 or more.";
  }

  if (!isPrice(get("packPrice"))) {
    errors.packPrice = "Enter a price of 0 or more.";
  }

  if (Object.keys(errors).length > 0) return { errors };

  return {
    profile: {
      quitDate,
      cigarettesPerDay: Number(get("cigarettesPerDay")),
      cigarettesPerPack: Number(get("cigarettesPerPack")),
      packPrice: Number(get("packPrice")),
      currency: get("currency"),
    },
  };
};
