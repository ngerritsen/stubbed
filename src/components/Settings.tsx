import { signOut } from "firebase/auth";
import { auth } from "../db.ts";
import type { Profile } from "../types.ts";
import Button from "./Button.tsx";
import ProfileForm from "./ProfileForm.tsx";

type Props = {
  quitDate: Date;
  onSave: (profile: Profile) => void;
  onCancel: () => void;
};

const Settings = ({ quitDate, onSave, onCancel }: Props) => (
  <div className="mx-auto max-w-md mt-12 flex flex-col gap-8">
    <h2 className="font-display font-bold text-3xl">Settings</h2>
    <ProfileForm
      quitDate={quitDate}
      submitLabel="Save"
      onSave={onSave}
      onCancel={onCancel}
    />
    <div className="border-t border-muted/15 pt-8">
      <Button fullWidth onClick={() => signOut(auth)}>
        Logout
      </Button>
    </div>
  </div>
);

export default Settings;
