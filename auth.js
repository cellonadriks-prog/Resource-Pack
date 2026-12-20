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
  signInWithRedirect,
  getRedirectResult
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ========================================
// FIREBASE CONFIGURATION
// ========================================

const firebaseConfig = {
  apiKey: "AIzaSyBlJI9zzsYCzgZIcGUVf7PzO_41qO-8ehc",
  authDomain: "atelier-vintage.firebaseapp.com",
  projectId: "atelier-vintage",
  storageBucket: "atelier-vintage.firebasestorage.app",
  messagingSenderId: "514378719746",
  appId: "1:514378719746:web:79a8a816233c6a8c08fd1b"
};

// ========================================
// INITIALIZE FIREBASE
// ========================================

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// ========================================
// LANDING PAGE REDIRECT
// ========================================

const REDIRECT_URL =
  "https://sites.google.com/view/direkejdcellona/home";

// ========================================
// HTML ELEMENTS
// ========================================

const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const message = document.getElementById("message");

const signup = document.getElementById("signup");
const login = document.getElementById("login");
const google = document.getElementById("google");
const facebook = document.getElementById("facebook");

// ========================================
// BUTTON SETUP
// ========================================

const buttons = [signup, login, google, facebook];

buttons.forEach(button => {
  if (button) {
    button.dataset.originalText = button.textContent.trim();
  }
});

// ========================================
// LOADING STATE
// ========================================

function setLoading(loading, activeButton) {

  buttons.forEach(button => {
    if (button) button.disabled = loading;
  });

  if (activeButton) {
    activeButton.textContent = loading
      ? "PLEASE WAIT..."
      : activeButton.dataset.originalText;
  }

}

// ========================================
// ERROR HANDLING
// ========================================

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

    "auth/unauthorized-domain":
      "This domain is not authorized in Firebase.",

    "auth/operation-not-allowed":
      "This sign-in method is not enabled in Firebase.",

    "auth/network-request-failed":
      "Network error. Please check your connection.",

    "auth/account-exists-with-different-credential":
      "An account already exists with this email. Use your original sign-in method.",

    "auth/invalid-oauth-client-id":
      "Check your Facebook App ID configuration."

  };

  if (message) {
    message.textContent =
      errors[error.code] ||
      "Something went wrong. Please try again.";
  }

}

// ========================================
// EMAIL SIGN UP
// ========================================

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
    message.textContent = "Your passwords do not match.";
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

    window.location.replace(REDIRECT_URL);

  } catch (error) {

    showError(error);
    setLoading(false, signup);

  }

});

// ========================================
// EMAIL LOGIN
// ========================================

login.addEventListener("click", async () => {

  try {

    message.textContent = "";
    setLoading(true, login);

    await signInWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value
    );

    window.location.replace(REDIRECT_URL);

  } catch (error) {

    showError(error);
    setLoading(false, login);

  }

});

// ========================================
// GOOGLE SIGN IN
// ========================================

google.addEventListener("click", async () => {

  try {

    message.textContent = "";
    setLoading(true, google);

    const provider = new GoogleAuthProvider();

    await signInWithRedirect(auth, provider);

  } catch (error) {

    showError(error);
    setLoading(false, google);

  }

});

// ========================================
// FACEBOOK SIGN IN
// ========================================

facebook.addEventListener("click", async () => {

  try {

    message.textContent = "";
    setLoading(true, facebook);

    const provider = new FacebookAuthProvider();

    await signInWithRedirect(auth, provider);

  } catch (error) {

    showError(error);
    setLoading(false, facebook);

  }

});

// ========================================
// HANDLE AUTHENTICATION REDIRECT
// ========================================

async function checkRedirectResult() {

  try {

    const result = await getRedirectResult(auth);

    if (result && result.user) {

      window.location.replace(REDIRECT_URL);

    }

  } catch (error) {

    showError(error);

    buttons.forEach(button => {

      if (button) {
        button.disabled = false;
        button.textContent = button.dataset.originalText;
      }

    });

  }

}

// ========================================
// CHECK REDIRECT RESULT ON PAGE LOAD
// ========================================

checkRedirectResult();
```
