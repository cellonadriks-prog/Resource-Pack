
 // ==========================================
 // FACEBOOK SIGN IN
 // ==========================================

facebook.addEventListener("click", async (event) => {
  event.preventDefault();

  try {
    showMessage("");
    setLoading(true, facebook);

    await authReady;

    const provider = new FacebookAuthProvider();

    // Request Facebook to show a fresh login flow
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
