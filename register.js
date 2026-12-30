
const API_URL = "https://script.google.com/macros/s/AKfycbxleStwgM-ob7vJYCS1P2BnsHmUSUz_jnJSWle5G4BaiEi2QcWTLXYkRDoikHt_ZSslXA/exec";

const registerForm = document.getElementById("registerForm");

registerForm.addEventListener("submit", async function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mob").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    alert("Passwords do not match.");
    return;
  }

  const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s])(?=\S{8,}).+$/;

if (!passwordRegex.test(password)) {
  alert(
    "Password must contain at least 8 characters, 1 uppercase letter, 1 number and 1 special character."
  );
  return;
}
  if (typeof grecaptcha === "undefined") {
    alert("Google reCAPTCHA is still loading. Please wait.");
    return;
  }

  const captchaToken = grecaptcha.getResponse();

  if (!captchaToken) {
    alert("Please complete Google reCAPTCHA.");
    return;
  }

  const btn = this.querySelector('[type="submit"]');
  btn.disabled = true;
  btn.textContent = "Creating Account...";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify({
        action: "register",
        fullName: name,
        email: email,
        mobile: mobile,
        password: password,
        confirmPassword: confirmPassword,
        captchaToken: captchaToken
      })
    });
    const passwordInput = document.getElementById("password");

passwordInput.addEventListener("input", function () {
  const value = this.value;

  updateRule("rule-length", value.length >= 8);
  updateRule("rule-uppercase", /[A-Z]/.test(value));
  updateRule("rule-lowercase", /[a-z]/.test(value));
  updateRule("rule-number", /[0-9]/.test(value));
  updateRule("rule-special", /[^A-Za-z0-9\s]/.test(value));
  updateRule("rule-space", !/\s/.test(value));
});

function updateRule(id, isValid) {
  const element = document.getElementById(id);

  element.classList.toggle("valid", isValid);
  element.classList.toggle("invalid", !isValid);

  element.textContent =
    (isValid ? "✔ " : "✖ ") +
    element.textContent.replace(/^[✔✖]\s*/, "");
}

    const result = await res.json();

    if (!result.success) {
      throw new Error(result.message);
    }

    alert("Registration successful!");
    this.reset();

  } catch (error) {
    console.error("Registration error:", error);
    alert(error.message || "Registration failed.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Create Account";
    if (typeof grecaptcha !== "undefined") {
      grecaptcha.reset()
        ;
    }
  }
});
