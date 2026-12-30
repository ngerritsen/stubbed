import type { MouseEvent } from "react";
import type { Profile } from "../types.ts";
import { DEFAULT_CURRENCY } from "../utils/currency.ts";
import {
  calcSavings,
  calcUsualSpending,
  formatCount,
  formatMoney,
} from "../utils/money.ts";
import Button from "./Button.tsx";
import Card from "./Card";

type Props = {
  profile: Profile;
  quitDate: Date;
  currentDate: Date;
  onOpenSettings: (event: MouseEvent<HTMLButtonElement>) => void;
};

type StatProps = {
  label: string;
  value: string;
};

const Stat = ({ label, value }: StatProps) => (
  <div className="flex flex-col-reverse justify-end">
    <dt className="text-sm text-muted">{label}</dt>
    <dd className="font-bold text-xl sm:text-2xl tabular-nums">{value}</dd>
  </div>
);

const Money = ({ profile, quitDate, currentDate, onOpenSettings }: Props) => {
  const { cigarettesPerDay, cigarettesPerPack, packPrice, currency } = profile;

  if (
    cigarettesPerDay === undefined ||
    cigarettesPerPack === undefined ||
    packPrice === undefined
  ) {
    return (
      <Card>
        <h2 className="uppercase text-sm text-muted mb-3">Money saved</h2>
        <p className="mb-4">
          Tell us how much you smoked and what a pack costs to see what you've
          saved.
        </p>
        <Button onClick={onOpenSettings}>Complete your profile</Button>
      </Card>
    );
  }

  const costs = { cigarettesPerDay, cigarettesPerPack, packPrice };
  const { cigarettes, packs, money } = calcSavings(
    currentDate,
    quitDate,
    costs,
  );
  const usualSpending = calcUsualSpending(costs);
  const format = (amount: number) =>
    formatMoney(amount, currency ?? DEFAULT_CURRENCY);

  return (
    <Card>
      <h2 className="uppercase text-sm text-muted mb-3">Money saved</h2>
      <p className="font-bold text-5xl mb-6 text-accent tabular-nums">
        {format(money)}
      </p>
      <dl className="grid grid-cols-2 gap-4">
        <Stat label="Cigarettes not smoked" value={formatCount(cigarettes)} />
        <Stat label="Packs not bought" value={formatCount(packs, 1)} />
      </dl>
      <div className="border-t border-line mt-5 pt-5">
        <h3 className="text-sm text-muted mb-3">
          What you'd spend if you still smoked
        </h3>
        <dl className="grid grid-cols-2 gap-4">
          <Stat label="Per month" value={format(usualSpending.month)} />
          <Stat label="Per year" value={format(usualSpending.year)} />
        </dl>
      </div>
    </Card>
  );
};

export default Money;
