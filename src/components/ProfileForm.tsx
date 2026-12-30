import React, { useMemo, useState } from "react";
import type { Profile } from "../types.ts";
import { DEFAULT_CURRENCY, getCurrencyOptions } from "../utils/currency.ts";
import { formatDateTimeInput } from "../utils/date.ts";
import { parseProfileForm, type ProfileErrors } from "../utils/profile.ts";
import Button from "./Button.tsx";
import Input from "./Input.tsx";
import Select from "./Select.tsx";

type Props = {
  profile?: Profile;
  submitLabel: string;
  onSave: (profile: Profile) => void;
  onCancel?: () => void;
};

const DEFAULT_CIGARETTES_PER_PACK = 20;

const ProfileForm = ({ profile, submitLabel, onSave, onCancel }: Props) => {
  const [errors, setErrors] = useState<ProfileErrors>({});
  const currencyOptions = useMemo(
    () => getCurrencyOptions(profile?.currency),
    [profile?.currency],
  );

  const onSubmit = (event: React.SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = parseProfileForm(new FormData(event.currentTarget));

    if (!result.profile) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    onSave(result.profile);
  };

  return (
    <form className="flex flex-col gap-4" noValidate onSubmit={onSubmit}>
      <Input
        name="quitDate"
        type="datetime-local"
        label="Quit date"
        defaultValue={
          profile?.quitDate && formatDateTimeInput(profile.quitDate)
        }
        error={errors.quitDate}
        fullWidth
      />
      <Input
        name="cigarettesPerDay"
        type="number"
        label="Cigarettes per day"
        defaultValue={profile?.cigarettesPerDay}
        min={1}
        step={1}
        inputMode="numeric"
        error={errors.cigarettesPerDay}
        fullWidth
      />
      <Input
        name="cigarettesPerPack"
        type="number"
        label="Cigarettes per pack"
        defaultValue={profile?.cigarettesPerPack ?? DEFAULT_CIGARETTES_PER_PACK}
        min={1}
        step={1}
        inputMode="numeric"
        error={errors.cigarettesPerPack}
        fullWidth
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          name="packPrice"
          type="number"
          label="Cost of a pack"
          defaultValue={profile?.packPrice}
          min={0}
          step="any"
          inputMode="decimal"
          error={errors.packPrice}
          fullWidth
        />
        <Select
          name="currency"
          label="Currency"
          options={currencyOptions}
          defaultValue={profile?.currency ?? DEFAULT_CURRENCY}
          fullWidth
        />
      </div>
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
