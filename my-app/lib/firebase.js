import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDQE7KmE6jWkMaUfaMdZxltePCw6ZFC0oo",
  authDomain: "nextjs-auth-app-e47ff.firebaseapp.com",
  projectId: "nextjs-auth-app-e47ff",
  storageBucket: "nextjs-auth-app-e47ff.firebasestorage.app",
  messagingSenderId: "784827805550",
  appId: "1:784827805550:web:14cee359effc9247b05b7f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);