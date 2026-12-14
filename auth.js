import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIGURATION
const firebaseConfig = {
  apiKey: "AIzaSyBlJI9zzsYCzgZIcGUVf7PzO_41qO-8ehc",
  authDomain: "atelier-vintage.firebaseapp.com",
  projectId: "atelier-vintage",
  storageBucket: "atelier-vintage.firebasestorage.app",
  messagingSenderId: "514378719746",
  appId: "1:514378719746:web:79a8a816233c6a8c08fd1b"
};

// INITIALIZE FIREBASE
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

// REDIRECT URL
const REDIRECT_URL = "https://sites.google.com/view/direkejdcellona/home";

// HTML ELEMENTS
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

// SIGN UP
document.getElementById("signup").addEventListener("click", async () => {
  try {
    await createUserWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value
    );

    message.textContent = "Account created! Redirecting...";
    window.location.href = REDIRECT_URL;

  } catch (error) {
    message.textContent = error.message;
  }
});

// LOGIN
document.getElementById("login").addEventListener("click", async () => {
  try {
    await signInWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value
    );

    message.textContent = "Welcome back! Redirecting...";
    window.location.href = REDIRECT_URL;

  } catch (error) {
    message.textContent = error.message;
  }
});

// GOOGLE LOGIN
document.getElementById("google").addEventListener("click", async () => {
  try {
    await signInWithPopup(auth, provider);

    message.textContent = "Google sign-in successful! Redirecting...";
    window.location.href = REDIRECT_URL;

  } catch (error) {
    message.textContent = error.message;
  }
});
