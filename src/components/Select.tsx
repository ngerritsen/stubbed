import { useId } from "react";

type Props = {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  defaultValue?: string;
  fullWidth?: boolean;
};

const Select = ({ name, label, options, defaultValue, fullWidth }: Props) => {
  const id = useId();

  return (
    <div className="flex flex-col gap-2 min-w-0">
      <label className="font-bold" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className={`h-12.5 px-4 border rounded border-muted/80 bg-bg ${fullWidth ? "w-full" : ""}`}
        name={name}
        defaultValue={defaultValue}
      >
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;
