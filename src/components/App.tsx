import { useState } from "react";
import useAuth from "../hooks/useAuth.ts";
import useProfile from "../hooks/useProfile.ts";
import Header from "./Header.tsx";
import Login from "./Login.tsx";
import Profile from "./Profile.tsx";
import ProfileForm from "./ProfileForm.tsx";
import Settings from "./Settings.tsx";

const App = () => {
  const { initialized, user } = useAuth();
  const { loaded, profile, saveProfile } = useProfile(user);
  const [screen, setScreen] = useState<"home" | "settings">("home");
  const quitDate = profile?.quitDate;
  const openSettings = () => setScreen("settings");

  // Start the next login on Home.
  if (!user && screen !== "home") setScreen("home");

  const renderScreen = () => {
    if (!initialized) return null;
    if (!user) return <Login />;
    if (!loaded) return null;

    if (!quitDate) {
      return (
        <div className="mx-auto max-w-md mt-12">
          <ProfileForm
            profile={profile}
            submitLabel="Let's go!"
            onSave={saveProfile}
          />
        </div>
      );
    }

    if (screen === "settings") {
      return (
        <Settings
          profile={profile}
          onSave={(changes) => {
            saveProfile(changes);
            setScreen("home");
          }}
          onCancel={() => setScreen("home")}
        />
      );
    }

    return (
      <Profile
        profile={profile}
        quitDate={quitDate}
        onOpenSettings={openSettings}
      />
    );
  };

  return (
    <div className="container mx-auto px-6">
      <Header
        loggedIn={user !== null}
        onOpenSettings={quitDate && openSettings}
      />
      {renderScreen()}
    </div>
  );
};

export default App;
