// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js"
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
// https://firebase.google.com/docs/web/setup#available-libraries

// Firebase configuration (these aren't secrets)
const firebaseConfig = {
  apiKey: "AIzaSyCSwroVd_E3grOgl57cNk47hz6kYgsaVi4",
  authDomain: "grizzhacks9.firebaseapp.com",
  projectId: "grizzhacks9",
  storageBucket: "grizzhacks9.firebasestorage.app",
  messagingSenderId: "839348687458",
  appId: "1:839348687458:web:b57e1bb161e1ff5784b73b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export {
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    signOut,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
export {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp,
    deleteField,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";
export const auth = getAuth(app);
export const database = getFirestore(app);
