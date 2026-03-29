import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0r0lr4dkau6PO6eJMJkgJOsMkMERCMIc",
  authDomain: "nova-ai-pro.firebaseapp.com",
  projectId: "nova-ai-pro",
  storageBucket: "nova-ai-pro.firebasestorage.app",
  messagingSenderId: "767583961519",
  appId: "1:767583961519:web:9e1f216cd018a469bfef5a"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);