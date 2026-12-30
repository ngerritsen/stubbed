import { signOut } from "firebase/auth";
import type { RefObject } from "react";
import { auth } from "../db.ts";
import type { Profile } from "../types.ts";
import Button from "./Button.tsx";
import Dialog from "./Dialog.tsx";
import ProfileForm from "./ProfileForm.tsx";

type Props = {
  open: boolean;
  profile: Profile;
  /** Name or email address of the logged-in account, if it has one. */
  accountName?: string;
  /** The button that gets focus on closing. */
  openerRef: RefObject<HTMLElement | null>;
  /** Gets focus instead if that button is gone. */
  fallbackFocusRef: RefObject<HTMLElement | null>;
  onSave: (profile: Profile) => void;
  onClose: () => void;
};

const Settings = ({
  open,
  profile,
  accountName,
  openerRef,
  fallbackFocusRef,
  onSave,
  onClose,
}: Props) => (
  <Dialog
    open={open}
    title="Settings"
    openerRef={openerRef}
    fallbackFocusRef={fallbackFocusRef}
    closeOnOutsideClick={false}
    narrow
    onClose={onClose}
  >
    <ProfileForm
      profile={profile}
      submitLabel="Save"
      onSave={onSave}
      onCancel={onClose}
    />
    <div className="border-t border-muted/15 mt-6 pt-6">
      {accountName && (
        <p className="text-muted mb-4 wrap-anywhere">
          Logged in as <span className="font-bold text-fg">{accountName}</span>
        </p>
      )}
      <Button fullWidth onClick={() => signOut(auth)}>
        Logout
      </Button>
    </div>
  </Dialog>
);

export default Settings;
