import useAuth from "../hooks/useAuth.ts";
import Header from "./Header.tsx";
import Login from "./Login.tsx";
import Profile from "./Profile.tsx";

const App = () => {
  const { initialized, user } = useAuth();

  return (
    <div className="container mx-auto px-6">
      <Header />
      {initialized ? user ? <Profile user={user} /> : <Login /> : null}
    </div>
  );
};

export default App;
