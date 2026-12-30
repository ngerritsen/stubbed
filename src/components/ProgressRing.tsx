type Props = {
  /** Between 0 and 1. */
  value: number;
  children: React.ReactNode;
};

const RADIUS = 44;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

/** Decorative: show the same information as text next to it. */
const ProgressRing = ({ value, children }: Props) => (
  <div
    aria-hidden="true"
    className="relative shrink-0 w-24 h-24 sm:w-36 sm:h-36 text-accent"
  >
    <svg viewBox="0 0 100 100" fill="none" className="w-full h-full -rotate-90">
      <circle
        cx="50"
        cy="50"
        r={RADIUS}
        strokeWidth="8"
        className="stroke-raised"
      />
      {value > 0 && (
        <circle
          cx="50"
          cy="50"
          r={RADIUS}
          stroke="currentColor"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${value * CIRCUMFERENCE} ${CIRCUMFERENCE}`}
        />
      )}
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center text-fg">
      {children}
    </div>
  </div>
);

export default ProgressRing;
