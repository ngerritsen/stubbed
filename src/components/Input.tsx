import React, { useId } from "react";

type Props = {
  name: string;
  type?: React.HTMLInputTypeAttribute;
  label: string;
  defaultValue?: string | number;
  min?: number;
  step?: number | "any";
  inputMode?: "numeric" | "decimal";
  error?: string;
  fullWidth?: boolean;
};

const Input = ({
  name,
  type,
  label,
  defaultValue,
  min,
  step,
  inputMode,
  error,
  fullWidth,
}: Props) => {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-2 min-w-0">
      <label className="font-bold" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        // iOS ignores the width of date inputs that have their native look.
        className={`min-w-0 px-4 py-3 border rounded ${type === "datetime-local" ? "appearance-none" : ""} ${error ? "border-danger" : "border-muted/80"} ${fullWidth ? "w-full" : ""}`}
        name={name}
        type={type}
        defaultValue={defaultValue}
        min={min}
        step={step}
        inputMode={inputMode}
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
