import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDySO23bjF9nUuBV46Iz9Y8_wbId3wg7qU",
  authDomain: "rural-health-connect-41a63.firebaseapp.com",
  projectId: "rural-health-connect-41a63",
  storageBucket: "rural-health-connect-41a63.firebasestorage.app",
  messagingSenderId: "70010288813",
  appId: "1:70010288813:web:9857aab63c064c90ec6424",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
