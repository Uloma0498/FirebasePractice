// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAUZRU_me_UHanQu-Mg1cslPX6sUssFhzk",
  authDomain: "fir-practice-575a0.firebaseapp.com",
  projectId: "fir-practice-575a0",
  storageBucket: "fir-practice-575a0.firebasestorage.app",
  messagingSenderId: "79866576485",
  appId: "1:79866576485:web:ec34177ef7a85a34f2d08c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export const db = getFirestore();