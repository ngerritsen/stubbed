import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import useAuth from "../hooks/useAuth.ts";
import useProfile from "../hooks/useProfile.ts";
import Button from "./Button.tsx";
import Header from "./Header.tsx";
import Login from "./Login.tsx";
import Notice from "./Notice.tsx";
import Profile from "./Profile.tsx";
import ProfileForm from "./ProfileForm.tsx";
import Settings from "./Settings.tsx";

const App = () => {
  const { initialized, user } = useAuth();
  const {
    loaded,
    profile,
    saveProfile,
    saveFailed,
    retrySave,
    dismissFailedSave,
  } = useProfile(user);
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
          accountName={user.displayName || user.email || undefined}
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
    <div className="mx-auto max-w-275 px-6 pb-6">
      <Header
        loggedIn={user !== null}
        onOpenSettings={quitDate && openSettings}
      />
      {saveFailed && (
        <Notice>
          <p className="flex-1 min-w-48 font-bold">
            Your changes weren't saved.
          </p>
          <div className="flex items-center gap-2">
            <Button onClick={retrySave}>Try again</Button>
            <Button
              variant="icon"
              icon={faXmark}
              label="Dismiss"
              onClick={dismissFailedSave}
            />
          </div>
        </Notice>
      )}
      {renderScreen()}
    </div>
  );
};

export default App;
