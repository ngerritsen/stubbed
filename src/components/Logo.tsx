import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSmoking } from "@fortawesome/free-solid-svg-icons";
import HexBadge from "../components/HexBadge.tsx";

type Props = {
  size?: "lg" | "md";
};

const sizeClassNames: Record<NonNullable<Props["size"]>, string> = {
  lg: "h-30",
  md: "h-14",
};

const Logo = ({ size }: Props) => (
  <div className="relative text-accent">
    <HexBadge className={`${sizeClassNames[size ?? "md"]} w-auto`} />
    <FontAwesomeIcon
      icon={faSmoking}
      className="absolute inset-0 m-auto text-fg text-l"
    />
  </div>
);

export default Logo;
