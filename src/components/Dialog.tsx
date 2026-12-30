import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useId, useRef, type MouseEvent, type RefObject } from "react";
import Button from "./Button.tsx";

type Props = {
  open: boolean;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  /** The button that opens the dialog, which gets focus back on closing. */
  openerRef: RefObject<HTMLElement | null>;
  /** Gets focus instead if the opener is gone by then. */
  fallbackFocusRef?: RefObject<HTMLElement | null>;
  /** The part of the content to start at, instead of the top. */
  scrollToRef?: RefObject<HTMLElement | null>;
  /** Turn off if a misclick would lose what the user entered. */
  closeOnOutsideClick?: boolean;
  /** Wide enough for a form, instead of a grid or timeline. */
  narrow?: boolean;
  onClose: () => void;
};

/** Whether the backdrop was hit, which counts as the dialog itself. */
const isOutside = (event: MouseEvent<HTMLDialogElement>) => {
  if (event.target !== event.currentTarget) return false;

  const { left, right, top, bottom } =
    event.currentTarget.getBoundingClientRect();

  return (
    event.clientX < left ||
    event.clientX >= right ||
    event.clientY < top ||
    event.clientY >= bottom
  );
};

/** Fills the screen on phones. Its content scrolls, the title doesn't. */
const Dialog = ({
  open,
  title,
  subtitle,
  children,
  openerRef,
  fallbackFocusRef,
  scrollToRef,
  closeOnOutsideClick = true,
  narrow,
  onClose,
}: Props) => {
  const ref = useRef<HTMLDialogElement>(null);
  const pressedOutside = useRef(false);
  const titleId = useId();

  useEffect(() => {
    if (open) {
      ref.current?.showModal();
      scrollToRef?.current?.scrollIntoView({ block: "center" });
    } else {
      ref.current?.close();
    }
  }, [open, scrollToRef]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={`m-auto w-full h-dvh max-w-none max-h-none sm:w-[calc(100%-4rem)] ${narrow ? "sm:max-w-lg" : "sm:max-w-3xl"} sm:h-fit sm:max-h-[85dvh] open:flex flex-col overflow-hidden bg-surface text-fg sm:border border-muted/15 sm:rounded-lg backdrop:bg-black/70`}
      onClose={() => {
        // Safari doesn't focus a clicked button, so it can't return there.
        const opener = openerRef.current;
        (opener?.isConnected ? opener : fallbackFocusRef?.current)?.focus();
        onClose();
      }}
      // Checking the press too ignores drags that end outside.
      onPointerDown={(event) => {
        pressedOutside.current = isOutside(event);
      }}
      onClick={(event) => {
        if (closeOnOutsideClick && pressedOutside.current && isOutside(event)) {
          onClose();
        }
      }}
    >
      {open && (
        <>
          <div className="shrink-0 flex items-start justify-between gap-4 p-4 sm:p-6 pb-3 sm:pb-3">
            <div>
              <h2 id={titleId} className="font-display font-bold text-2xl">
                {title}
              </h2>
              {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
            </div>
            <div className="-mt-1 -mr-3">
              <Button
                variant="icon"
                icon={faXmark}
                label="Close"
                onClick={onClose}
              />
            </div>
          </div>
          {/* Relative, so hidden texts inside don't make the dialog scroll. */}
          <div className="relative flex-1 min-h-0 overflow-y-auto overscroll-contain [scrollbar-color:var(--muted)_transparent] p-4 sm:p-6 pt-3 sm:pt-3">
            {children}
          </div>
        </>
      )}
    </dialog>
  );
};

export default Dialog;
