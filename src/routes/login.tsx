import { createFileRoute } from "@tanstack/react-router";
import {
  faMicrosoft,
  faGoogle,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";
import {
  GoogleAuthProvider,
  GithubAuthProvider,
  OAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "../db.ts";
import Button from "../components/Button.tsx";

const googleProvider = new GoogleAuthProvider();
const microsoftProvider = new OAuthProvider("microsoft.com");
const githubProvider = new GithubAuthProvider();

export const Route = createFileRoute("/login")({
  component: Login,
});

function Login() {
  return (
    <div className="mx-auto max-w-sm mt-48 flex flex-col gap-3">
      <Button
        icon={faGoogle}
        onClick={() => {
          signInWithPopup(auth, googleProvider).catch((error) => {
            console.log(error);
          });
        }}
      >
        Login with Google
      </Button>
      <Button
        icon={faMicrosoft}
        onClick={() => {
          signInWithPopup(auth, microsoftProvider).catch((error) => {
            console.log(error);
          });
        }}
      >
        Login with Microsoft
      </Button>
      <Button
        icon={faGithub}
        onClick={() => {
          signInWithPopup(auth, githubProvider).catch((error) => {
            console.log(error);
          });
        }}
      >
        Login with GitHub
      </Button>
    </div>
  );
}
