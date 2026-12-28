import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

const firebaseConfig = {
  // अपना Firebase कॉन्फ़िग यहाँ डालें
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
console.log("Firebase Sync Ready", db);
