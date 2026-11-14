import { createRootRoute, Outlet, useNavigate } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import { useEffect, useState } from "react";
import useUser from "../hooks/useUser.ts";
import Header from "../components/Header.tsx";

const RootLayout = () => {
  const navigate = useNavigate();
  const user = useUser();
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (!initialized) setInitialized(true);
    else if (!user) navigate({ to: "/login" });
    else navigate({ to: "/profile" });
  }, [user]);

  return (
    <div className="container mx-auto px-6">
      <Header />
      <Outlet />
      <TanStackRouterDevtools />
    </div>
  );
};

export const Route = createRootRoute({ component: RootLayout });
