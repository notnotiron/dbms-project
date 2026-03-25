import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAfqIafplc9LNA4EaunTfW4pIfPCEkOZhk",
  authDomain: "sikkimtraildb.firebaseapp.com",
  projectId: "sikkimtraildb",
  storageBucket: "sikkimtraildb.firebasestorage.app",
  messagingSenderId: "88319385360",
  appId: "1:88319385360:web:daf3107482c5c65c884f95",
  measurementId: "G-2L6Q0N5YRT"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);