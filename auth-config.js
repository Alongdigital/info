/* Along Digital - Authentication Configuration */

const AUTH_CONFIG = {
  API_URL: "PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE"
};

/* Common API request */

async function authRequest(action, data = {}) {

  if (!AUTH_CONFIG.API_URL ||
      AUTH_CONFIG.API_URL.includes("PASTE_YOUR")) {
    throw new Error("Authentication backend is not configured.");
  }

  const response = await fetch(AUTH_CONFIG.API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify({
      action: action,
      ...data
    })
  });

  if (!response.ok) {
    throw new Error("Server communication failed.");
  }

  const result = await response.json();

  if (!result || typeof result.success !== "boolean") {
    throw new Error("Invalid server response.");
  }

  return result;
}

/* Common status message */

function authMessage(form, message, type = "error") {

  let box = form.querySelector(".auth-status");

  if (!box) {
    box = document.createElement("div");
    box.className = "auth-status";
    box.setAttribute("role", "status");
    box.setAttribute("aria-live", "polite");
    form.appendChild(box);
  }

  box.textContent = message;
  box.style.marginTop = "15px";
  box.style.padding = "12px";
  box.style.borderRadius = "7px";
  box.style.fontSize = "13px";
  box.style.background =
    type === "success" ? "#183326" : "#3b2020";
  box.style.color =
    type === "success" ? "#9de4b5" : "#ffaaaa";
}

/* Common CAPTCHA validation */

function getCaptchaToken() {

  if (typeof grecaptcha === "undefined") {
    throw new Error("reCAPTCHA is not available. Reload the page.");
  }

  const token = grecaptcha.getResponse();

  if (!token) {
    throw new Error("Please complete Google reCAPTCHA.");
  }

  return token;
}

/* Common button state */

function setAuthButton(button, loading, originalText) {

  button.disabled = loading;
  button.textContent = loading ? "Please wait..." : originalText;
}
