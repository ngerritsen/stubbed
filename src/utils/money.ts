import type { SmokingCosts } from "../types.ts";

const MS_PER_DAY = 1000 * 60 * 60 * 24;
const DAYS_PER_YEAR = 365;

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

/** What smoking would cost per month and per year. */
export const calcUsualSpending = ({
  cigarettesPerDay,
  cigarettesPerPack,
  packPrice,
}: SmokingCosts) => {
  const year =
    (cigarettesPerDay / cigarettesPerPack) * packPrice * DAYS_PER_YEAR;

  return { month: year / 12, year };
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
