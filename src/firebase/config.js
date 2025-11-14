import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAxBRktWxhEcjon3tzC5bWG0SlorZ44t-8",
  authDomain: "sistema-becarios.firebaseapp.com",
  projectId: "sistema-becarios",
  storageBucket: "sistema-becarios.firebasestorage.app",
  messagingSenderId: "650769750596",
  appId: "1:650769750596:web:a3585a956d1ce8c2c13a11",
  measurementId: "G-54H7PHEKZ8"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
