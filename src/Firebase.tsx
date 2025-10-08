// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth/cordova";
import { getFirestore } from "firebase/firestore/lite";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDfDDG6LeKuF5P7y7t_vsri4ek58Yb4Vms",
  authDomain: "spotlight-40a55.firebaseapp.com",
  projectId: "spotlight-40a55",
  storageBucket: "spotlight-40a55.firebasestorage.app",
  messagingSenderId: "706951383475",
  appId: "1:706951383475:web:48a73debc0d16fce9e23c6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app)