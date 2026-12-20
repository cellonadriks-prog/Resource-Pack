```javascript
import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ==========================================
// FIREBASE CONFIGURATION
// ==========================================

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "atelier-vintage.firebaseapp.com",
  projectId: "atelier-vintage",
  storageBucket: "atelier-vintage.firebasestorage.app",
  messagingSenderId: "514378719746",
  appId: "1:514378719746:web:79a8a816233c6a8c08fd1b"
};

// ==========================================
// INITIALIZE FIREBASE
// ==========================================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ==========================================
// ELEMENTS
// ==========================================

const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.getElementById("message");

const signup = document.getElementById("signup");
const login = document.getElementById("login");
const google = document.getElementById("google");
const facebook = document.getElementById("facebook");

// ==========================================
// REDIRECT DESTINATION
// ==========================================

const REDIRECT_URL =
  "https://sites.google.com/view/direkejdcellona/home";

// ==========================================
// BUTTONS
// ==========================================

const buttons = [
  signup,
  login,
  google,
  facebook
];

// Save original button labels

buttons.forEach(button => {
  if (button) {
    button.dataset.originalText = button.textContent.trim();
  }
});

// ==========================================
// ERROR HANDLING
// ==========================================

function showError(error) {

  console.error("Firebase Authentication:", error);

  const errors = {

    "auth/email-already-in-use":
      "This email is already registered.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Password must be at least 6 characters.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/user-not-found":
      "No account found with this email.",

    "auth/wrong-password":
      "Incorrect password.",

    "auth/popup-closed-by-user":
      "Sign-in was cancelled.",

    "auth/popup-blocked":
      "Your browser blocked the sign-in popup. Please allow popups.",

    "auth/unauthorized-domain":
      "This domain is not authorized in Firebase.",

    "auth/operation-not-allowed":
      "This sign-in method is not enabled in Firebase.",

    "auth/account-exists-with-different-credential":
      "An account already exists with this email. Please use your original sign-in method.",

    "auth/network-request-failed":
      "Network error. Please check your internet connection.",

    "auth/invalid-oauth-client-id":
      "Check your Facebook App ID configuration."

  };

  if (message) {
    message.textContent =
      errors[error.code] ||
      "Something went wrong. Please try again.";
  }

}

// ==========================================
// LOADING STATE
// ==========================================

function setLoading(loading, activeButton) {

  buttons.forEach(button => {
    if (button) {
      button.disabled = loading;
    }
  });

  if (activeButton) {
    activeButton.textContent = loading
      ? "PLEASE WAIT..."
      : activeButton.dataset.originalText;
  }

}

// ==========================================
// EMAIL SIGN UP
// ==========================================

signup.addEventListener("click", async () => {

  const userEmail = email.value.trim();
  const userPassword = password.value;

  if (!userEmail) {
    message.textContent = "Please enter your email address.";
    email.focus();
    return;
  }

  if (!userPassword) {
    message.textContent = "Please enter your password.";
    password.focus();
    return;
  }

  if (userPassword !== confirmPassword.value) {
    message.textContent =
      "Your passwords do not match. Please try again.";

    confirmPassword.focus();
    return;
  }

  try {

    message.textContent = "";

    setLoading(true, signup);

    await createUserWithEmailAndPassword(
      auth,
      userEmail,
      userPassword
    );

    window.location.href = REDIRECT_URL;

  } catch (error) {

    showError(error);

    setLoading(false, signup);

  }

});

// ==========================================
// EMAIL LOGIN
// ==========================================

login.addEventListener("click", async () => {

  try {

    message.textContent = "";

    setLoading(true, login);

    await signInWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value
    );

    window.location.href = REDIRECT_URL;

  } catch (error) {

    showError(error);

    setLoading(false, login);

  }

});

// ==========================================
// GOOGLE LOGIN
// ==========================================

google.addEventListener("click", async () => {

  try {

    message.textContent = "";

    setLoading(true, google);

    const provider = new GoogleAuthProvider();

    await signInWithPopup(auth, provider);

    window.location.href = REDIRECT_URL;

  } catch (error) {

    showError(error);

    setLoading(false, google);

  }

});

// ==========================================
// FACEBOOK LOGIN
// ==========================================

facebook.addEventListener("click", async () => {

  try {

    message.textContent = "";

    setLoading(true, facebook);

    const provider = new FacebookAuthProvider();

    await signInWithPopup(auth, provider);

    // Redirect after successful Facebook authentication

    window.location.href = REDIRECT_URL;

  } catch (error) {

    showError(error);

    setLoading(false, facebook);

  }

});
```
