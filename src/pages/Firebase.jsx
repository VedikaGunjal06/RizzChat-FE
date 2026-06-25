
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBcmcc6m1QTfkIH8DSaQJhIEfBRMLITauk",
  authDomain: "auth-0806-1d9e4.firebaseapp.com",
  projectId: "auth-0806-1d9e4",
  storageBucket: "auth-0806-1d9e4.firebasestorage.app",
  messagingSenderId: "511401948844",
  appId: "1:511401948844:web:398322c6617e72dc841109",
  measurementId: "G-6B6RZ949R6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;
