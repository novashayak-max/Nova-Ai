import { auth } from "./firebase.js";
import {
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const provider = new GoogleAuthProvider();

// Google Login
window.googleLogin = function () {
  signInWithPopup(auth, provider)
    .then((result) => {
      window.location.href = "chat.html";
    })
    .catch((error) => {
      alert("Login Error: " + error.message);
    });
};

// Logout
window.logout = function () {
  signOut(auth).then(() => {
    window.location.href = "index.html";
  });
};

// Auto Redirect
onAuthStateChanged(auth, (user) => {
  if (user) {
    if (location.pathname.includes("index")) {
      window.location.href = "chat.html";
    }
  } else {
    if (location.pathname.includes("chat")) {
      window.location.href = "index.html";
    }
  }
});