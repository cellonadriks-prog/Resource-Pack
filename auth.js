
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIG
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

// ELEMENTS
const email = document.getElementById("email");
const password = document.getElementById("password");
const message = document.getElementById("message");

const signup = document.getElementById("signup");
const login = document.getElementById("login");
const google = document.getElementById("google");
const facebook = document.getElementById("facebook");

const REDIRECT_URL = "https://sites.google.com/view/direkejdcellona/home";

const buttons = [signup, login, google, facebook].filter(Boolean);

// FRIENDLY ERROR MESSAGES
function showError(error) {
  const errors = {
    "auth/email-already-in-use": "This email is already registered.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/invalid-credential": "Incorrect email or password.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password.",
    "auth/popup-closed-by-user": "Sign-in was cancelled.",
    "auth/account-exists-with-different-credential":
      "An account already exists with this email. Please sign in using your original method.",
    "auth/unauthorized-domain":
      "This domain is not authorized in Firebase.",
    "auth/operation-not-allowed":
      "This sign-in method is not enabled in Firebase."
  };

  message.textContent =
    errors[error.code] || "Something went wrong. Please try again.";
}

// LOADING STATE
function setLoading(loading, activeButton, originalText) {
  buttons.forEach(button => {
    button.disabled = loading;
  });

  activeButton.textContent = loading ? "Please wait..." : originalText;
}

// SIGN UP
signup.addEventListener("click", async () => {
  const originalText = signup.textContent;

  try {
    message.textContent = "";
    setLoading(true, signup, originalText);

    await createUserWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value
    );

    window.location.href = REDIRECT_URL;

  } catch (error) {
    showError(error);
    setLoading(false, signup, originalText);
  }
});

// LOGIN
login.addEventListener("click", async () => {
  const originalText = login.textContent;

  try {
    message.textContent = "";
    setLoading(true, login, originalText);

    await signInWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value
    );

    window.location.href = REDIRECT_URL;

  } catch (error) {
    showError(error);
    setLoading(false, login, originalText);
  }
});

// GOOGLE SIGN IN
google.addEventListener("click", async () => {
  const originalText = google.textContent;

  try {
    message.textContent = "";
    setLoading(true, google, originalText);

    const provider = new GoogleAuthProvider();

    await signInWithPopup(auth, provider);

    window.location.href = REDIRECT_URL;

  } catch (error) {
    showError(error);
    setLoading(false, google, originalText);
  }
});

// FACEBOOK SIGN IN
facebook.addEventListener("click", async () => {
  const originalText = facebook.textContent;

  try {
    message.textContent = "";
    setLoading(true, facebook, originalText);

    const provider = new FacebookAuthProvider();

    await signInWithPopup(auth, provider);

    window.location.href = REDIRECT_URL;

  } catch (error) {
    showError(error);
    setLoading(false, facebook, originalText);
  }
});
