// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC7pLU7Qw8FcT1U6LgasCuO4ECwvjuF4Pk",
  authDomain: "innovator-hub-music-91db6.firebaseapp.com",
  projectId: "innovator-hub-music-91db6",
  storageBucket: "innovator-hub-music-91db6.firebasestorage.app",
  messagingSenderId: "985736978226",
  appId: "1:985736978226:web:7cfcb507f3a0416f85c12b"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)