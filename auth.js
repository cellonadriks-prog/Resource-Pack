import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

// Replace this whole configuration with the Web App config
// from Firebase Console > Project settings > General > Your apps.
const firebaseConfig = {
  apiKey: "AIzaSyBlJI9zzsYCzgZIcGUVf7PzO_41qO-8ehc",
  authDomain: "atelier-vintage.firebaseapp.com",
  projectId: "atelier-vintage",
  storageBucket: "atelier-vintage.firebasestorage.app",
  messagingSenderId: "514378719746",
  appId: "1:514378719746:web:79a8a816233c6a8c08fd1b"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

document.getElementById("signup").addEventListener("click", async () => {
  try {
    await createUserWithEmailAndPassword(auth, email.value.trim(), password.value);
    message.textContent = "Account created successfully!";
  } catch (error) {
    message.textContent = error.message;
  }
});

document.getElementById("login").addEventListener("click", async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value.trim(), password.value);
    message.textContent = "Welcome back!";
  } catch (error) {
    message.textContent = error.message;
  }
});

document.getElementById("google").addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);
    message.textContent = "Google sign-in successful!";
  } catch (error) {
    message.textContent = error.message;
  }
});
