import type { Ref } from "react";
import Button from "./Button.tsx";

type Props = {
  title: string;
  subtitle: string;
  buttonRef: Ref<HTMLButtonElement>;
  buttonLabel: string;
  onViewAll: () => void;
};

/** Header of a card that shows a part of something, with a button for the rest. */
const ViewAllHeader = ({
  title,
  subtitle,
  buttonRef,
  buttonLabel,
  onViewAll,
}: Props) => (
  <div className="flex items-center justify-between gap-3 -mt-3 mb-2">
    <div className="flex flex-wrap items-baseline gap-x-3">
      <h2 className="uppercase text-sm text-muted">{title}</h2>
      <p className="text-sm text-muted">{subtitle}</p>
    </div>
    <Button
      ref={buttonRef}
      variant="text"
      label={buttonLabel}
      onClick={onViewAll}
    >
      View all
    </Button>
  </div>
);

export default ViewAllHeader;
