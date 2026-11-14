import React from "react";

type Props = {
  ref?: React.RefObject<HTMLInputElement | null>;
  type?: React.HTMLInputTypeAttribute;
  fullWidth?: boolean;
};

const Input = ({ ref, type, fullWidth }: Props) => (
  <input
    className={`px-4 py-3 border border-muted/80 rounded ${fullWidth ? "w-full" : undefined}`}
    ref={ref}
    type={type}
  />
);

export default Input;
