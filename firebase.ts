
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBstvAnuJtq0PI07r1049kSWJqDCW5kLQw",
  authDomain: "rehab-volley-ua.firebaseapp.com",
  projectId: "rehab-volley-ua",
  storageBucket: "rehab-volley-ua.firebasestorage.app",
  messagingSenderId: "834773863690",
  appId: "1:834773863690:web:d35f1c9bc31390af46fef3",
  measurementId: "G-TT5V5RMRJJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
export const db = getFirestore(app);
