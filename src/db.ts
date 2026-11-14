import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBU37dOuBzWZKUCFedSTx62yHR3YS6MoZo",
  authDomain: "stubbed-a6d0f.firebaseapp.com",
  projectId: "stubbed-a6d0f",
  storageBucket: "stubbed-a6d0f.firebasestorage.app",
  messagingSenderId: "647544998421",
  appId: "1:647544998421:web:9810266261f51038619c1c",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
