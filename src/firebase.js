// src/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// 🔒 Firebase config (birazdan dolduracağız)
const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: "",
};

// 🔥 Firebase başlat
const app = initializeApp(firebaseConfig);

// 🔑 Auth & DB export
export const auth = getAuth(app);
export const db = getFirestore(app);
