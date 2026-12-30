
const API_URL = "https://script.google.com/macros/s/AKfycbxleStwgM-ob7vJYCS1P2BnsHmUSUz_jnJSWle5G4BaiEi2QcWTLXYkRDoikHt_ZSslXA/exec";

document.getElementById("loginForm")
.addEventListener("submit", async function(event) {

  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (typeof grecaptcha === "undefined") {
    alert("Please wait. Google reCAPTCHA is loading.");
    return;
  }

  const captchaToken = grecaptcha.getResponse();

  if (!captchaToken) {
    alert("Please complete Google reCAPTCHA.");
    return;
  }

  const btn = this.querySelector('[type="submit"]');

  btn.disabled = true;
  btn.textContent = "Signing In...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "login",
        email: email,
        password: password,
        captchaToken: captchaToken
      })
    });

    const result = await res.json();

    if (!result.success) {
      throw new Error(result.message);
    }

    alert("Credentials verified. Persistent session is not configured yet.");

  } catch (error) {
    console.error("Login error:", error);
    alert(error.message || "Login failed.");

  } finally {
    btn.disabled = false;
    btn.textContent = "Sign In";

    if (typeof grecaptcha !== "undefined") {
      grecaptcha.reset(
        
      );
    }
  }
});
