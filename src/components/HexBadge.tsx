type Props = { className?: string };

const HexBadge = ({ className }: Props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 72 80"
    width="72"
    height="80"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M36 3 L68 21 L68 59 L36 77 L4 59 L4 21 Z"
      fill="currentColor"
      fillOpacity="0.08"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M36 11 L61 25 L61 55 L36 69 L11 55 L11 25 Z"
      stroke="currentColor"
      strokeOpacity="0.35"
      strokeWidth="1"
      strokeLinejoin="round"
    />
  </svg>
);

export default HexBadge;
