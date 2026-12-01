import { initializeApp, getApps, getApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCaz1QhB2enr9aYukjvQu1DaW30BBNWIZM",
  authDomain: "chefhub-d4a62.firebaseapp.com",
  projectId: "chefhub-d4a62",
  storageBucket: "chefhub-d4a62.firebasestorage.app",
  messagingSenderId: "865526691524",
  appId: "1:865526691524:web:cd49e01d38aa014ae5fb91",
  measurementId: "G-TEKZDZDQDL",
};

// Reuse existing Firebase app if already initialized
const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

export let analytics = null;
if (typeof window !== "undefined") {
  isSupported()
    .then((supported) => {
      if (supported) {
        analytics = getAnalytics(app);
      }
    })
    .catch(() => {
      // Ignore analytics support check errors in restricted environments
    });
}

export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();