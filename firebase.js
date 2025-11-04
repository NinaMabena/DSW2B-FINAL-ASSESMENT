// firebase.js
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBbg-EOlXOmqZTbi4MwMIrpWOrrXKaSdEU",
  authDomain: "hotel-booking-280d6.firebaseapp.com",
  projectId: "hotel-booking-280d6",
  storageBucket: "hotel-booking-280d6.firebasestorage.app",
  messagingSenderId: "813282521556",
  appId: "1:813282521556:web:85903079fcd3eb1a4ea641",
  measurementId: "G-8Z636ZMLPJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const storage = getStorage(app);

export default app;