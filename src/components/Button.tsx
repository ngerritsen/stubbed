import type { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

type Props = {
  children: React.ReactNode;
  onClick: () => void;
  icon?: IconProp;
  fullWidth?: boolean;
};

const Button = ({ children, onClick, icon, fullWidth }: Props) => (
  <button
    className={`flex items-center justify-center gap-3 px-5 py-3 rounded-lg bg-surface border border-muted/15 cursor-pointer font-bold hover:bg-raised/60 ${fullWidth ? "w-full" : undefined}`}
    onClick={onClick}
  >
    {icon && <FontAwesomeIcon icon={icon} />}
    <span>{children}</span>
  </button>
);

export default Button;
