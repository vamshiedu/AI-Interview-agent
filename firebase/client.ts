// Import the functions you need from the SDKs you need
import { getApp, getApps, initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD5yU7dxems7hI4S0U-V8YbFffQSaFlkhM",
  authDomain: "ai-agent-b42db.firebaseapp.com",
  projectId: "ai-agent-b42db",
  storageBucket: "ai-agent-b42db.firebasestorage.app",
  messagingSenderId: "10944303413",
  appId: "1:10944303413:web:fa92c836e572c1941afc7c",
  measurementId: "G-1Y371XXSBS",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
// const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const db = getFirestore(app);
