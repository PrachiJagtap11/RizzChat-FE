// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCkEHnEJRxETqsfNVhNsLI6_2nXMtdsvI4",
  authDomain: "auth1131.firebaseapp.com",
  projectId: "auth1131",
  storageBucket: "auth1131.firebasestorage.app",
  messagingSenderId: "913355186026",
  appId: "1:913355186026:web:a1acf489988e9836eecf13",
  measurementId: "G-JK6THXZVZ7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;