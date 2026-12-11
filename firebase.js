
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC5CYXo3KnD22ZHBBZ53TwSdjC6U9MEYzM",
  authDomain: "viewza-1bcf0.firebaseapp.com",
  projectId: "viewza-1bcf0",
  storageBucket: "viewza-1bcf0.firebasestorage.app",
  messagingSenderId: "1035718275312",
  appId: "1:1035718275312:web:fb93951d90e1d4d08c9235"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
