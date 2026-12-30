import { faGear } from "@fortawesome/free-solid-svg-icons";
import { signOut } from "firebase/auth";
import type { MouseEvent, Ref } from "react";
import Button from "../components/Button.tsx";
import Logo from "../components/Logo.tsx";
import { auth } from "../db.ts";

type Props = {
  loggedIn: boolean;
  settingsButtonRef?: Ref<HTMLButtonElement>;
  onOpenSettings?: (event: MouseEvent<HTMLButtonElement>) => void;
};

const Header = ({ loggedIn, settingsButtonRef, onOpenSettings }: Props) => (
  <header className="flex items-center justify-between py-6">
    <div className="flex items-center gap-6">
      <Logo />
      <h1 className="font-display font-bold text-4xl">Stubbed</h1>
    </div>
    {loggedIn &&
      (onOpenSettings ? (
        // Lines the icon up with the page edge, despite its larger click area.
        <div className="-mr-3">
          <Button
            ref={settingsButtonRef}
            variant="icon"
            icon={faGear}
            label="Settings"
            onClick={onOpenSettings}
          />
        </div>
      ) : (
        <Button onClick={() => signOut(auth)}>Logout</Button>
      ))}
  </header>
);

export default Header;
