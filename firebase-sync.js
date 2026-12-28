import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";
const firebaseConfig = {
  apiKey: "AIzaSyBSLrdkhvVuQX1Elqczz4Co-lkA6kfHg0c",
  authDomain: "umar-electronics-43c03.firebaseapp.com",
  projectId: "umar-electronics-43c03",
  storageBucket: "umar-electronics-43c03.firebasestorage.app",
  messagingSenderId: "329539477051",
  appId: "1:329539477051:web:2842486a13bc467790c61e",
  measurementId: "G-DREMFSSETC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
console.log("Firebase Sync Ready", db);
