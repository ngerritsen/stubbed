const MS_PER_DAY = 1000 * 60 * 60 * 24;
const PRICE_PER_SMOKE = 0.65;

export const calcMoneySaved = (
  currentDate: Date,
  quitDate: Date,
  smokesPerDay = 10,
) => {
  const elapsedMs = currentDate.getTime() - quitDate.getTime();
  const elapsedDays = elapsedMs / MS_PER_DAY;
  const smokesSaved = Math.max(0, Math.floor(elapsedDays * smokesPerDay));
  return PRICE_PER_SMOKE * smokesSaved;
};

export const formatMoney = (amount: number) => {
  const formatter = new Intl.NumberFormat(undefined, {
    style: "currency",
    currency: "EUR",
  });
  return formatter.format(amount);
};
