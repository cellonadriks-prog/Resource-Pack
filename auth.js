
import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  setPersistence,
  browserLocalPersistence
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// ==========================================
// ATELIER VINTAGE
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

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Keep users signed in
const authReady = setPersistence(
  auth,
  browserLocalPersistence
);

// ==========================================
// REDIRECT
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

const required = {
  email,
  password,
  confirmPassword,
  message,
  signup,
  login,
  google
};

const missing = Object.entries(required)
  .filter(([, element]) => !element)
  .map(([name]) => name);

if (missing.length) {
  throw new Error(
    "Missing HTML elements: " + missing.join(", ")
  );
}

// ==========================================
// BUTTON MANAGEMENT
// ==========================================

const buttons = [signup, login, google];

const originalLabels = new Map();

buttons.forEach(button => {
  originalLabels.set(button, button.innerHTML);
});

function setLoading(loading, activeButton = null) {
  buttons.forEach(button => {
    button.disabled = loading;
    button.setAttribute("aria-busy", String(
      loading && button === activeButton
    ));

    button.innerHTML =
      loading && button === activeButton
        ? "PLEASE WAIT..."
        : originalLabels.get(button);
  });
}

// ==========================================
// MESSAGE SYSTEM
// ==========================================

function showMessage(text, isError = true) {
  message.textContent = text;
  message.style.color = isError
    ? "#e3bd88"
    : "#b9c99b";

  message.setAttribute("role", "status");
  message.setAttribute("aria-live", "polite");
}

// ==========================================
// REDIRECT
// ==========================================

function redirectUser() {
  showMessage(
    "Authentication successful. Redirecting...",
    false
  );

  setTimeout(() => {
    window.location.assign(REDIRECT_URL);
  }, 1000);
}

// ==========================================
// ERROR HANDLING
// ==========================================

function showError(error) {
  console.error("Authentication error:", error);

  const errors = {
    "auth/unauthorized-domain":
      "This website domain is not authorized in Firebase.",

    "auth/operation-not-allowed":
      "This sign-in method is not enabled.",

    "auth/popup-closed-by-user":
      "The login window was closed.",

    "auth/popup-blocked":
      "Your browser blocked the login window.",

    "auth/email-already-in-use":
      "This email is already registered. Please sign in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Your password must contain at least 6 characters.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/user-disabled":
      "This account has been disabled.",

    "auth/network-request-failed":
      "Network error. Please check your connection.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later.",

    "auth/account-exists-with-different-credential":
      "This email uses another sign-in method. Please use your original method."
  };

  showMessage(
    errors[error.code] ||
    "Something went wrong. Please try again."
  );
}

// ==========================================
// INPUT VALIDATION
// ==========================================

function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

// ==========================================
// EMAIL AUTHENTICATION
// ==========================================

async function handleEmailAuth(mode, activeButton) {
  if (activeButton.disabled) return;

  const userEmail = email.value.trim();
  const userPassword = password.value;

  showMessage("");

  if (!userEmail) {
    showMessage("Please enter your email.");
    email.focus();
    return;
  }

  if (!validateEmail(userEmail)) {
    showMessage("Please enter a valid email address.");
    email.focus();
    return;
  }

  if (!userPassword) {
    showMessage("Please enter your password.");
    password.focus();
    return;
  }

  if (mode === "signup") {
    if (userPassword.length < 6) {
      showMessage("Password must be at least 6 characters.");
      password.focus();
      return;
    }

    if (!confirmPassword.value) {
      showMessage("Please confirm your password.");
      confirmPassword.focus();
      return;
    }

    if (userPassword !== confirmPassword.value) {
      showMessage("Your passwords do not match.");
      confirmPassword.focus();
      return;
    }
  }

  setLoading(true, activeButton);

  try {
    await authReady;

    if (mode === "signup") {
      await createUserWithEmailAndPassword(
        auth,
        userEmail,
        userPassword
      );
    } else {
      await signInWithEmailAndPassword(
        auth,
        userEmail,
        userPassword
      );
    }

    redirectUser();

  } catch (error) {
    showError(error);
    setLoading(false);
  }
}

// ==========================================
// SIGN UP
// ==========================================

signup.addEventListener("click", event => {
  event.preventDefault();
  handleEmailAuth("signup", signup);
});

// ==========================================
// SIGN IN
// ==========================================

login.addEventListener("click", event => {
  event.preventDefault();
  handleEmailAuth("login", login);
});

// ==========================================
// GOOGLE AUTHENTICATION
// ==========================================

google.addEventListener("click", async event => {
  event.preventDefault();

  if (google.disabled) return;

  showMessage("");
  setLoading(true, google);

  try {
    await authReady;

    const provider = new GoogleAuthProvider();

    provider.setCustomParameters({
      prompt: "select_account"
    });

    await signInWithPopup(auth, provider);

    redirectUser();

  } catch (error) {
    showError(error);
    setLoading(false);
  }
});
