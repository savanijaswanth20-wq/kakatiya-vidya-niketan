import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeFirestore, getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAohZnvODPciVeVxqW8DOMnpnpJn4OhesQ",
  authDomain: "sincere-choir-r6ppv.firebaseapp.com",
  projectId: "sincere-choir-r6ppv",
  storageBucket: "sincere-choir-r6ppv.firebasestorage.app",
  messagingSenderId: "50351468550",
  appId: "1:50351468550:web:e59124367611fe6ac51387"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Auth
const auth = getAuth(app);

// Initialize Firestore with custom databaseId if provided, otherwise default
const databaseId = "ai-studio-feed2f9d-95da-438c-8204-4d0933bd9851";
const db = databaseId 
  ? initializeFirestore(app, {}, databaseId) 
  : getFirestore(app);

// Initialize Storage
const storage = getStorage(app);

export { app, auth, db, storage };
