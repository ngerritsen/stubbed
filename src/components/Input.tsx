import React, { useId } from "react";

type Props = {
  ref?: React.RefObject<HTMLInputElement | null>;
  type?: React.HTMLInputTypeAttribute;
  label: string;
  defaultValue?: string;
  error?: string;
  fullWidth?: boolean;
};

const Input = ({ ref, type, label, defaultValue, error, fullWidth }: Props) => {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2">
      <label className="font-bold" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        className={`px-4 py-3 border rounded ${error ? "border-danger" : "border-muted/80"} ${fullWidth ? "w-full" : ""}`}
        ref={ref}
        type={type}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <p id={errorId} role="alert" className="text-danger">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
