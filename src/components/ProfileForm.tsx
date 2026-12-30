import React, { useRef, useState } from "react";
import type { Profile } from "../types.ts";
import { formatDateTimeInput } from "../utils/date.ts";
import Button from "./Button.tsx";
import Input from "./Input.tsx";

type Props = {
  quitDate?: Date;
  submitLabel: string;
  onSave: (profile: Profile) => void;
  onCancel?: () => void;
};

const ProfileForm = ({ quitDate, submitLabel, onSave, onCancel }: Props) => {
  const dateRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | undefined>();

  const onSubmit = (event: React.SyntheticEvent) => {
    event.preventDefault();

    const value = dateRef.current?.value;

    if (!value) {
      setError("Enter the date and time you quit.");
      return;
    }

    const newQuitDate = new Date(value);

    if (newQuitDate > new Date()) {
      setError("Your quit date can't be in the future.");
      return;
    }

    setError(undefined);
    onSave({ quitDate: newQuitDate });
  };

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={onSubmit}>
      <Input
        type="datetime-local"
        label="Quit date"
        ref={dateRef}
        defaultValue={quitDate && formatDateTimeInput(quitDate)}
        error={error}
        fullWidth
      />
      <Button type="submit" fullWidth>
        {submitLabel}
      </Button>
      {onCancel && (
        <Button fullWidth onClick={onCancel}>
          Cancel
        </Button>
      )}
    </form>
  );
};

export default ProfileForm;
