// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getFirestore} from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCWUQxALPjKMGk4xsoSSY_JrAbe2kLTAdE",
  authDomain: "e-book-project-1.firebaseapp.com",
  projectId: "e-book-project-1",
  storageBucket: "e-book-project-1.firebasestorage.app",
  messagingSenderId: "939726570350",
  appId: "1:939726570350:web:854a90fb25daf434c0f77f",
  measurementId: "G-RGCKJD1VVT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);