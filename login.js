
const API_URL = "https://script.google.com/macros/s/AKfycbxleStwgM-ob7vJYCS1P2BnsHmUSUz_jnJSWle5G4BaiEi2QcWTLXYkRDoikHt_ZSslXA/exec";

document.getElementById("loginForm")
.addEventListener("submit", async function(event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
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
        action: "login",
        email,
        password,
        captchaToken
      })
    });

    const result = await res.json();

    if (!result.success) throw new Error(result.message);

    alert("Credentials verified. Persistent session is not configured yet.");

  } catch (error) {
    alert(error.message || "Login failed.");
  } finally {
    btn.disabled = false;
    grecaptcha.reset(
     
    );
  }
});
