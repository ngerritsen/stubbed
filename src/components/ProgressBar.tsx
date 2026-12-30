import { useEffect, useRef, useState } from "react";

type Props = {
  /** Between 0 and 1. */
  value: number;
  label: string;
  /** Shown in a popover on hover, tap or focus. */
  details: string;
  /** Sets the text color, which the bar is filled with. */
  className?: string;
};

const ProgressBar = ({ value, label, details, className }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  // By keyboard focus or tap, so it stays open when the mouse passes by.
  const [pinned, setPinned] = useState(false);
  const open = hovered || pinned;
  // Rounded down, so it never says 100% too early.
  const percentage = Math.floor(value * 100);

  useEffect(() => {
    if (!open) return;

    const close = () => {
      setHovered(false);
      setPinned(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Keeps a dialog around it open.
      event.preventDefault();
      close();
    };
    // Tapping elsewhere doesn't always move focus on touch screens.
    const handlePointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) close();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      role="progressbar"
      tabIndex={0}
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percentage}
      aria-valuetext={`${percentage}%, ${details}`}
      className={`relative w-full py-3 ${className ?? ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
      onPointerUp={(event) => {
        if (event.pointerType !== "mouse") setPinned(true);
      }}
      onFocus={(event) => {
        // Not after a mouse click, or it would stay open when the mouse leaves.
        if (event.currentTarget.matches(":focus-visible")) setPinned(true);
      }}
      onBlur={() => setPinned(false)}
    >
      <div className="h-1.5 rounded-full bg-line overflow-hidden">
        <div
          className="h-full rounded-full bg-current"
          style={{ width: `${value * 100}%` }}
        />
      </div>
      {open && (
        <div
          aria-hidden="true"
          className="absolute z-10 bottom-full left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-md bg-raised border border-muted/30 shadow-lg text-sm text-fg text-center w-max max-w-28 lg:max-w-none"
        >
          {details}
        </div>
      )}
    </div>
  );
};

export default ProgressBar;
