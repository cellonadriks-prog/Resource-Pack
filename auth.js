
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

const authReady = setPersistence(
  auth,
  browserLocalPersistence
);

// ==========================================
// REDIRECT URL
// ==========================================

const REDIRECT_URL =
  "https://sites.google.com/view/direkejdcellona/home";

// ==========================================
// HTML ELEMENTS
// ==========================================

const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const confirmField = document.getElementById("confirmField");
const message = document.getElementById("message");

const signup = document.getElementById("signup");
const login = document.getElementById("login");
const google = document.getElementById("google");

// ==========================================
// CHECK REQUIRED ELEMENTS
// ==========================================

const required = {
  email,
  password,
  confirmPassword,
  confirmField,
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

buttons.forEach(button => {
  button.dataset.originalText = button.textContent.trim();
});

function setLoading(loading, activeButton = null) {
  buttons.forEach(button => {
    button.disabled = loading;

    button.textContent =
      button === activeButton && loading
        ? "PLEASE WAIT..."
        : button.dataset.originalText;
  });
}

// ==========================================
// MESSAGE
// ==========================================

function showMessage(text, isError = true) {
  message.textContent = text;

  message.style.color = isError
    ? "#e3bd88"
    : "#b9c99b";
}

// ==========================================
// REDIRECT
// ==========================================

function redirectUser() {
  showMessage(
    "Login successful! Redirecting...",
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
  console.error("Authentication error:", {
    code: error.code,
    message: error.message
  });

  const errors = {
    "auth/unauthorized-domain":
      "This domain is not authorized in Firebase.",

    "auth/operation-not-allowed":
      "This login method is not enabled in Firebase.",

    "auth/popup-closed-by-user":
      "Login was cancelled.",

    "auth/popup-blocked":
      "Your browser blocked the login popup.",

    "auth/account-exists-with-different-credential":
      "This email is already registered using another sign-in method. Please use your original login method.",

    "auth/email-already-in-use":
      "This email is already registered. Please log in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Password must be at least 6 characters.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/network-request-failed":
      "Network error. Check your internet connection.",

    "auth/too-many-requests":
      "Too many attempts. Try again later."
  };

  showMessage(
    errors[error.code] ||
    `Something went wrong: ${error.code || error.message}`
  );
}

// ==========================================
// EMAIL SIGN UP / LOGIN
// ==========================================

async function handleEmailAuth(mode, activeButton) {
  const userEmail = email.value.trim();
  const userPassword = password.value;

  showMessage("");

  if (!userEmail) {
    showMessage("Please enter your email.");
    email.focus();
    return;
  }

  if (!userPassword) {
    showMessage("Please enter your password.");
    password.focus();
    return;
  }

  if (mode === "signup") {
    if (!confirmPassword.value) {
      showMessage("Please confirm your password.");
      confirmPassword.focus();
      return;
    }

    if (userPassword !== confirmPassword.value) {
      showMessage("Passwords do not match.");
      confirmPassword.focus();
      return;
    }
  }

  try {
    setLoading(true, activeButton);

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
// SIGN UP BUTTON
// ==========================================

signup.addEventListener("click", event => {
  event.preventDefault();

  handleEmailAuth("signup", signup);
});

// ==========================================
// LOGIN BUTTON
// ==========================================

login.addEventListener("click", event => {
  event.preventDefault();

  handleEmailAuth("login", login);
});

// ==========================================
// GOOGLE LOGIN
// ==========================================

google.addEventListener("click", async event => {
  event.preventDefault();

  try {
    showMessage("");

    setLoading(true, google);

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
