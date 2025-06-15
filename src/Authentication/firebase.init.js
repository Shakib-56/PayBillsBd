// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyApbW31tvhmwIzUcdre8Xf1OyqvCCi6ebA",
  authDomain: "pay-billsbd.firebaseapp.com",
  projectId: "pay-billsbd",
  storageBucket: "pay-billsbd.firebasestorage.app",
  messagingSenderId: "579133393066",
  appId: "1:579133393066:web:b011947f2f27189937e8d3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);