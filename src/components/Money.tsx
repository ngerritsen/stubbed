import type { Profile } from "../types.ts";
import { DEFAULT_CURRENCY } from "../utils/currency.ts";
import { calcSavings, formatCount, formatMoney } from "../utils/money.ts";
import Button from "./Button.tsx";
import Card from "./Card";

type Props = {
  profile: Profile;
  quitDate: Date;
  currentDate: Date;
  onOpenSettings: () => void;
};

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

  const { cigarettes, packs, money } = calcSavings(currentDate, quitDate, {
    cigarettesPerDay,
    cigarettesPerPack,
    packPrice,
  });

  return (
    <Card>
      <h2 className="uppercase text-sm text-muted mb-3">Money saved</h2>
      <p className="font-bold text-5xl mb-6 text-accent">
        {formatMoney(money, currency ?? DEFAULT_CURRENCY)}
      </p>
      <dl className="grid grid-cols-2 gap-4">
        <div className="flex flex-col-reverse justify-end">
          <dt className="text-sm text-muted">Cigarettes not smoked</dt>
          <dd className="font-bold text-2xl">{formatCount(cigarettes)}</dd>
        </div>
        <div className="flex flex-col-reverse justify-end">
          <dt className="text-sm text-muted">Packs not bought</dt>
          <dd className="font-bold text-2xl">{formatCount(packs, 1)}</dd>
        </div>
      </dl>
    </Card>
  );
};

export default Money;
