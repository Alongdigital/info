
const API_URL = "https://script.google.com/macros/s/AKfycbxleStwgM-ob7vJYCS1P2BnsHmUSUz_jnJSWle5G4BaiEi2QcWTLXYkRDoikHt_ZSslXA/exec";

document.getElementById("registerForm")
.addEventListener("submit", async function(event) {
  event.preventDefault();

  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  const captchaToken = grecaptcha.getResponse();

  if (!captchaToken) {
    alert("Please complete Google reCAPTCHA.");
    return;
  }

  const btn = this.querySelector('[type="submit"]');
  btn.disabled = true;

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {"Content-Type": "text/plain;charset=utf-8"},
      body: JSON.stringify({
        action: "register",
        fullName: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        mobile: document.getElementById("mobile").value.trim(),
        password,
        confirmPassword,
        captchaToken
      })
    });

    const result = await res.json();

    if (!result.success) throw new Error(result.message);

    alert("Registration successful!");
    this.reset();

  } catch (error) {
    alert(error.message || "Registration failed.");
  } finally {
    btn.disabled = false;
    grecaptcha.reset();
  }
});
