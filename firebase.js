import {
  getFirestore,
  doc,
  getDoc
}
from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

console.log("Firebase JS Loaded");
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {

  apiKey: "AIzaSyALqzoBdVqkkjMKSbYFjXkNIMoLyVcRhO0",

  authDomain: "niot-inventory-system.firebaseapp.com",

  projectId: "niot-inventory-system",

  storageBucket: "niot-inventory-system.firebasestorage.app",

  messagingSenderId: "996776682083",

  appId: "1:996776682083:web:34ff4b7ccfd3b289308e56"

};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

window.login = async function(){

  console.log("Login button clicked");

  const email =
  document.getElementById("email").value;

  const password =
  document.getElementById("password").value;

  try{

  console.log("Before Login");

  const userCredential =
await signInWithEmailAndPassword(
  auth,
  email,
  password
);

  console.log("Login Success");

const userDoc = await getDoc(
  doc(db, "users", email.includes("superadmin") ? "superadmin" :
               email.includes("labadmin") ? "labadmin" :
               "viewer")
);

const role = userDoc.data().role;

localStorage.setItem(
  "userRole",
  role
);

window.location.href =
"dashboard.html";

  }
  catch(error){

    alert(error.message);

  }

}
window.db = db;
window.doc = doc;
window.getDoc = getDoc;
window.auth = auth;