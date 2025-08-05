// Only use this if you're storing scores to Firebase later
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-app.js";
import { getDatabase, ref, set } from "https://www.gstatic.com/firebasejs/9.6.10/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAZs1GVAXIyvq8oz1v-uNNfcHmhQUSN2o4",
  authDomain: "safeinfluencer-414f5.firebaseapp.com",
  databaseURL: "https://safeinfluencer-414f5-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "safeinfluencer-414f5",
  storageBucket: "safeinfluencer-414f5.appspot.com",
  messagingSenderId: "643220833502",
  appId: "1:643220833502:web:5d53f95d78af544db9ae4f"
};

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

export function saveScore(user, score) {
  set(ref(db, 'users/' + user), { score });
}