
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

const authReady = setPersistence(
  auth,
  browserLocalPersistence
);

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

const confirmField = document.getElementById("confirmField");
const message = document.getElementById("message");

const signup = document.getElementById("signup");
const login = document.getElementById("login");
const google = document.getElementById("google");
const facebook = document.getElementById("facebook");

// ==========================================
// VERIFY HTML ELEMENTS
// ==========================================

const requiredElements = {
  email,
  password,
  confirmPassword,
  confirmField,
  message,
  signup,
  login,
  google,
  facebook
};

const missingElements = Object.entries(requiredElements)
  .filter(([, element]) => !element)
  .map(([name]) => name);

if (missingElements.length > 0) {
  console.error("Missing HTML elements:", missingElements);

  throw new Error(
    "Atelier Vintage: Missing HTML elements: " +
    missingElements.join(", ")
  );
}

// ==========================================
// BUTTON MANAGEMENT
// ==========================================

const buttons = [signup, login, google, facebook];

buttons.forEach(button => {
  button.dataset.originalText = button.textContent.trim();
});

function setLoading(isLoading, activeButton = null) {
  buttons.forEach(button => {
    button.disabled = isLoading;

    if (button === activeButton) {
      button.textContent = isLoading
        ? "PLEASE WAIT..."
        : button.dataset.originalText;
    }
  });
}

// ==========================================
// MESSAGE HANDLING
// ==========================================

function showMessage(text, isError = true) {
  message.textContent = text;
  message.style.color = isError ? "#e3bd88" : "#b9c99b";
}

function showError(error) {
  console.error("Atelier Vintage Authentication Error:", error);

  const errors = {
    "auth/email-already-in-use":
      "This email is already registered. Please sign in.",

    "auth/invalid-email":
      "Please enter a valid email address.",

    "auth/weak-password":
      "Your password must be at least 6 characters.",

    "auth/invalid-credential":
      "Incorrect email or password.",

    "auth/user-not-found":
      "No account found with this email.",

    "auth/wrong-password":
      "Incorrect password.",

    "auth/popup-closed-by-user":
      "Sign-in was cancelled.",

    "auth/popup-blocked":
      "Your browser blocked the sign-in popup. Allow popups and try again.",

    "auth/unauthorized-domain":
      "This website domain is not authorized in Firebase.",

    "auth/operation-not-allowed":
      "This sign-in method is not enabled in Firebase.",

    "auth/network-request-failed":
      "Network error. Please check your connection.",

    "auth/account-exists-with-different-credential":
      "An account already exists with this email. Sign in using your original method.",

    "auth/invalid-oauth-client-id":
      "Please check your Facebook App ID configuration.",

    "auth/cancelled-popup-request":
      "Another sign-in popup is already open.",

    "auth/too-many-requests":
      "Too many attempts. Please try again later.",

    "auth/operation-not-supported-in-this-environment":
      "This browser environment does not support this sign-in method."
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
    showMessage("Please enter your email address.");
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
      showMessage("Your passwords do not match.");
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

    showMessage(
      "Authentication successful. Redirecting...",
      false
    );

    window.location.assign(REDIRECT_URL);

  } catch (error) {
    showError(error);
    setLoading(false, activeButton);
  }
}

// ==========================================
// EMAIL SIGN UP
// ==========================================

signup.addEventListener("click", event => {
  event.preventDefault();
  handleEmailAuth("signup", signup);
});

// ==========================================
// EMAIL LOGIN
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

    await signInWithPopup(auth, provider);

    showMessage(
      "Google sign-in successful. Redirecting...",
      false
    );

    window.location.assign(REDIRECT_URL);

  } catch (error) {
    showError(error);
    setLoading(false, google);
  }
});

// ==========================================
// FACEBOOK LOGIN
// ==========================================

facebook.addEventListener("click", async event => {
  event.preventDefault();

  try {
    showMessage("");
    setLoading(true, facebook);

    await authReady;

    const provider = new FacebookAuthProvider();

    provider.setCustomParameters({
      auth_type: "login"
    });

    await signInWithPopup(auth, provider);

    showMessage(
      "Facebook sign-in successful. Redirecting...",
      false
    );

    window.location.assign(REDIRECT_URL);

  } catch (error) {
    showError(error);
    setLoading(false, facebook);
  }
});

// ==========================================
// ENTER KEY SUPPORT
// ==========================================

[email, password, confirmPassword].forEach(input => {
  input.addEventListener("keydown", event => {
    if (event.key !== "Enter") return;

    event.preventDefault();

    if (confirmField.hidden) {
      login.click();
    } else {
      signup.click();
    }
  });
});

// ==========================================
// INITIALIZATION
// ==========================================

console.log(
  "Atelier Vintage Firebase Authentication loaded successfully."
);
