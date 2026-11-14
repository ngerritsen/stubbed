import Logo from "../components/Logo.tsx";
import { auth } from "../db.ts";
import { signOut } from "firebase/auth";
import Button from "../components/Button.tsx";
import useAuth from "../hooks/useAuth.ts";

const Header = () => {
  const { user } = useAuth();

  return (
    <header className="flex items-center justify-between py-6">
      <div className="flex items-center gap-6">
        <Logo />
        <h1 className="font-display font-bold text-4xl">Stubbed</h1>
      </div>
      {user && <Button onClick={() => signOut(auth)}>Logout</Button>}
    </header>
  );
};

export default Header;
