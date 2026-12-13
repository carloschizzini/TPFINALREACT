import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const config = {
  apiKey: "AIzaSyA5D0DUoRS-7dSiOtXbUw30Zrr6QtUWVm8",
  authDomain: "viva-argentina-tp-react.firebaseapp.com",
  projectId: "viva-argentina-tp-react",
  storageBucket: "viva-argentina-tp-react.firebasestorage.app",
  messagingSenderId: "729370498041",
  appId: "1:729370498041:web:828a7245f6f78ec0a06328",
};
export const adminUid = "uL9TVMaVuWWULBmSe3KuHjU2rAU2";

export const configurado = Boolean(
  config.apiKey && config.authDomain && config.projectId && config.appId,
);
const app = configurado ? initializeApp(config) : null;
export const auth = app ? getAuth(app) : null;
export const db = app ? getFirestore(app) : null;
