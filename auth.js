
import {
  initializeApp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  setPersistence,
  browserLocalPersistence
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

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const authReady = setPersistence(
  auth,
  browserLocalPersistence
);

const REDIRECT_URL =
  "https://sites.google.com/view/direkejdcellona/home";

// HTML ELEMENTS
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const confirmField = document.getElementById("confirmField");
const message = document.getElementById("message");

const signup = document.getElementById("signup");
const login = document.getElementById("login");
const google = document.getElementById("google");
const facebook = document.getElementById("facebook");

const required = {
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

const missing = Object.entries(required)
  .filter(([, element]) => !element)
  .map(([name]) => name);

if (missing.length) {
  throw new Error(
    "Missing HTML elements: " + missing.join(", ")
  );
}

// BUTTON MANAGEMENT
const buttons = [signup, login, google, facebook];

buttons.forEach(button => {
  button.dataset.originalText =
    button.textContent.trim();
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

function showMessage(text, isError = true) {
  message.textContent = text;
  message.style.color = isError
    ? "#e3bd88"
    : "#b9c99b";
}

// ERROR HANDLING
function showError(error) {
  console.error("Authentication error:", {
    code: error.code,
    message: error.message,
    customData: error.customData
  });

  const errors = {
    "auth/invalid-credential-or-provider-id":
      "Facebook provider credentials are invalid. Check the Facebook App ID and App Secret in Firebase.",

    "auth/invalid-oauth-client-id":
      "Facebook App ID is incorrect.",

    "auth/unauthorized-domain":
      "This domain is not authorized in Firebase Authentication.",

    "auth/operation-not-allowed":
      "This sign-in method is not enabled in Firebase.",

    "auth/popup-closed-by-user":
      "Login was cancelled.",

    "auth/popup-blocked":
      "Your browser blocked the login popup.",

    "auth/account-exists-with-different-credential":
      "This email is already registered using another sign-in method.",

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
      "Too many attempts. Please try again later."
  };

  showMessage(
    errors[error.code] ||
    `Something went wrong: ${error.code || error.message}`
  );
}

// REDIRECT
function redirectUser() {
  window.location.assign(REDIRECT_URL);
}

// EMAIL SIGN UP / LOGIN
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

    showMessage("Successful! Redirecting...", false);
    redirectUser();

  } catch (error) {
    showError(error);
    setLoading(false);
  }
}

signup.addEventListener("click", event => {
  event.preventDefault();
  handleEmailAuth("signup", signup);
});

login.addEventListener("click", event => {
  event.preventDefault();
  handleEmailAuth("login", login);
});

// GOOGLE LOGIN
google.addEventListener("click", async event => {
  event.preventDefault();

  try {
    showMessage("");
    setLoading(true, google);

    await authReady;

    const provider = new GoogleAuthProvider();

    await signInWithPopup(auth, provider);

    showMessage(
      "Google login successful. Redirecting...",
      false
    );

    redirectUser();

  } catch (error) {
    showError(error);
    setLoading(false);
  }
});

// FACEBOOK LOGIN - DIAGNOSTIC VERSION
facebook.addEventListener("click", async event => {
  event.preventDefault();

  try {
    showMessage("");
    setLoading(true, facebook);

    await authReady;

    const provider = new FacebookAuthProvider();

    provider.addScope("email");

    console.log(
      "Facebook provider ID:",
      provider.providerId
    );

    console.log(
      "Firebase project:",
      firebaseConfig.projectId
    );

    const result = await signInWithPopup(
      auth,
      provider
    );

    console.log("Facebook login successful:", {
      uid: result.user.uid,
      provider: result.providerId
    });

    showMessage(
      "Facebook login successful. Redirecting...",
      false
    );

    redirectUser();

  } catch (error) {
    console.error("FACEBOOK LOGIN DIAGNOSTICS:", {
      code: error.code,
      message: error.message,
      customData: error.customData
    });

    showError(error);
    setLoading(false);
  }
});

// ENTER KEY SUPPORT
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

console.log(
  "Atelier Vintage Authentication initialized."
);
