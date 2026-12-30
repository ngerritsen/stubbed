import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

const variantClasses = {
  default:
    "gap-3 px-5 py-3 rounded-lg bg-surface border border-muted/15 hover:bg-raised/60",
  icon: "min-w-11 min-h-11 text-xl text-muted hover:text-fg",
  text: "shrink-0 min-h-11 text-sm text-muted hover:text-fg",
};

type Props = {
  ref?: React.Ref<HTMLButtonElement>;
  children?: React.ReactNode;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit";
  variant?: keyof typeof variantClasses;
  icon?: IconProp;
  /** Accessible name, if the icon or text alone isn't clear enough. */
  label?: string;
  fullWidth?: boolean;
};

const Button = ({
  ref,
  children,
  onClick,
  type = "button",
  variant = "default",
  icon,
  label,
  fullWidth,
}: Props) => (
  <button
    ref={ref}
    type={type}
    aria-label={label}
    className={`flex items-center justify-center cursor-pointer font-bold ${variantClasses[variant]} ${fullWidth ? "w-full" : ""}`}
    onClick={onClick}
  >
    {icon && <FontAwesomeIcon icon={icon} />}
    {children && <span>{children}</span>}
  </button>
);

export default Button;
