// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyDRBWs9INKsS23R4aLdRulcd92E7ouON9c",
  authDomain: "colour-trading-1df33.firebaseapp.com",
  databaseURL: "https://colour-trading-1df33-default-rtdb.firebaseio.com",
  projectId: "colour-trading-1df33",
  storageBucket: "colour-trading-1df33.firebasestorage.app",
  messagingSenderId: "934126146032",
  appId: "1:934126146032:web:0e2f83625383244cc80d35",
  measurementId: "G-1RB7P7L5X6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };