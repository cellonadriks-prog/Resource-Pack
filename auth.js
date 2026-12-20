```javascript
// ==========================================
// ATELIER VINTAGE
// FIREBASE AUTHENTICATION
// ==========================================

import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  FacebookAuthProvider,
  signInWithPopup,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


// ==========================================
// FIREBASE CONFIGURATION
// ==========================================

const firebaseConfig = {
  apiKey: "AIzaSyBlJI9zzsYCzgZIcGUVf7PzO_41qO-8ehc",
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
// REDIRECT DESTINATION
// ==========================================

const REDIRECT_URL =
  "https://sites.google.com/view/direkejdcellona/home";


// ==========================================
// HTML ELEMENTS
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
// CHECK HTML ELEMENTS
// ==========================================

if (
  !email ||
  !password ||
  !confirmPassword ||
  !message ||
  !signup ||
  !login ||
  !google ||
  !facebook
) {
  throw new Error(
    "Atelier Vintage: One or more HTML elements are missing. Check your element IDs."
  );
}


// ==========================================
// BUTTON MANAGEMENT
// ==========================================

const buttons = [
  signup,
  login,
  google,
  facebook
];

buttons.forEach(button => {
  button.dataset.originalText = button.textContent.trim();
});

function setLoading(loading, activeButton) {

  buttons.forEach(button => {
    button.disabled = loading;
  });

  activeButton.textContent = loading
    ? "PLEASE WAIT..."
    : activeButton.dataset.originalText;

}


// ==========================================
// ERROR HANDLING
// ==========================================

function showError(error) {

  console.error("Atelier Vintage Auth Error:", error);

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
      "Login was cancelled.",

    "auth/popup-blocked":
      "Your browser blocked the login popup. Allow popups and try again.",

    "auth/unauthorized-domain":
      "This website domain is not authorized in Firebase.",

    "auth/operation-not-allowed":
      "This login method is not enabled in Firebase.",

    "auth/network-request-failed":
      "Network error. Check your internet connection.",

    "auth/account-exists-with-different-credential":
      "An account already exists with this email. Use your original login method.",

    "auth/invalid-oauth-client-id":
      "Facebook App ID configuration is incorrect.",

    "auth/cancelled-popup-request":
      "Another login popup is already open."

  };

  message.textContent =
    errors[error.code] ||
    `Login failed: ${error.code || error.message}`;

}


// ==========================================
// AUTHENTICATION INITIALIZATION
// ==========================================

const authReady = setPersistence(
  auth,
  browserLocalPersistence
);


// ==========================================
// EMAIL SIGN UP
// ==========================================

signup.addEventListener("click", async (event) => {

  event.preventDefault();

  const userEmail = email.value.trim();
  const userPassword = password.value;

  if (!userEmail) {
    message.textContent = "Please enter your email.";
    email.focus();
    return;
  }

  if (!userPassword) {
    message.textContent = "Please enter your password.";
    password.focus();
    return;
  }

  if (userPassword !== confirmPassword.value) {
    message.textContent = "Passwords do not match.";
    confirmPassword.focus();
    return;
  }

  try {

    message.textContent = "";
    setLoading(true, signup);

    await authReady;

    await createUserWithEmailAndPassword(
      auth,
      userEmail,
      userPassword
    );

    window.location.assign(REDIRECT_URL);

  } catch (error) {

    showError(error);
    setLoading(false, signup);

  }

});


// ==========================================
// EMAIL LOGIN
// ==========================================

login.addEventListener("click", async (event) => {

  event.preventDefault();

  try {

    message.textContent = "";
    setLoading(true, login);

    await authReady;

    await signInWithEmailAndPassword(
      auth,
      email.value.trim(),
      password.value
    );

    window.location.assign(REDIRECT_URL);

  } catch (error) {

    showError(error);
    setLoading(false, login);

  }

});


// ==========================================
// GOOGLE LOGIN
// ==========================================

google.addEventListener("click", async (event) => {

  event.preventDefault();

  try {

    message.textContent = "";
    setLoading(true, google);

    await authReady;

    const provider = new GoogleAuthProvider();

    await signInWithPopup(auth, provider);

    window.location.assign(REDIRECT_URL);

  } catch (error) {

    showError(error);
    setLoading(false, google);

  }

});


// ==========================================
// FACEBOOK LOGIN
// ==========================================

facebook.addEventListener("click", async (event) => {

  event.preventDefault();

  try {

    message.textContent = "";
    setLoading(true, facebook);

    await authReady;

    const provider = new FacebookAuthProvider();

    const result = await signInWithPopup(
      auth,
      provider
    );

    if (result.user) {

      window.location.assign(REDIRECT_URL);

    }

  } catch (error) {

    showError(error);
    setLoading(false, facebook);

  }

});


// ==========================================
// END OF AUTHENTICATION
// ==========================================
```
