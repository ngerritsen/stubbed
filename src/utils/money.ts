import type { SmokingCosts } from "../types.ts";

const MS_PER_DAY = 1000 * 60 * 60 * 24;

export const calcSavings = (
  currentDate: Date,
  quitDate: Date,
  { cigarettesPerDay, cigarettesPerPack, packPrice }: SmokingCosts,
) => {
  const elapsedMs = currentDate.getTime() - quitDate.getTime();
  const elapsedDays = elapsedMs / MS_PER_DAY;
  const cigarettes = Math.max(0, Math.floor(elapsedDays * cigarettesPerDay));
  const packs = cigarettes / cigarettesPerPack;

  return { cigarettes, packs, money: packs * packPrice };
};

export const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency }).format(
    amount,
  );

export const formatCount = (count: number, decimals = 0) =>
  new Intl.NumberFormat(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(count);
