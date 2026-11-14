import Card from "./Card";
import { calcMoneySaved, formatMoney } from "../utils/money.ts";

type Props = {
  quitDate: Date;
  currentDate: Date;
};

const Money = ({ quitDate, currentDate }: Props) => {
  const moneySaved = calcMoneySaved(currentDate, quitDate);

  return (
    <Card>
      <h2 className="uppercase text-sm text-muted mb-3">Money saved</h2>
      <p className="font-bold text-5xl mb-3 flex items-center text-accent">
        {formatMoney(moneySaved)}
      </p>
    </Card>
  );
};

export default Money;
