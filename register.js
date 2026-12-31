
/****************************************************
 * AD DIGILOG AUTH
 * REGISTER PAGE JAVASCRIPT
 * Along Digital
 ****************************************************/


// ================================================
// 1. GOOGLE APPS SCRIPT API URL
// ================================================

const API_URL = "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE";


// ================================================
// 2. ELEMENTS
// ================================================

const form = document.getElementById("registerForm");

const fullName = document.getElementById("fullName");
const mobile = document.getElementById("mobile");
const email = document.getElementById("email");
const gender = document.getElementById("gender");
const dob = document.getElementById("dob");

const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

const terms = document.getElementById("terms");

const formMessage = document.getElementById("formMessage");
const registerBtn = document.getElementById("registerBtn");


// ================================================
// 3. PASSWORD VISIBILITY
// ================================================

document.querySelectorAll(".toggle-password").forEach(button => {

  button.addEventListener("click", () => {

    const target = document.getElementById(button.dataset.target);

    const isHidden = target.type === "password";

    target.type = isHidden ? "text" : "password";

    button.textContent = isHidden ? "Hide" : "Show";

  });

});


// ================================================
// 4. PASSWORD SECURITY RULES
// ================================================

const rules = {

  ruleLength: value => value.length >= 8,

  ruleUpper: value => /[A-Z]/.test(value),

  ruleLower: value => /[a-z]/.test(value),

  ruleNumber: value => /[0-9]/.test(value),

  ruleSpecial: value => /[^A-Za-z0-9]/.test(value)

};


function checkPassword() {

  const value = password.value;

  let allValid = true;

  Object.entries(rules).forEach(([id, test]) => {

    const element = document.getElementById(id);

    const valid = test(value);

    element.classList.toggle("valid", valid);

    element.classList.toggle(
      "invalid",
      value.length > 0 && !valid
    );

    element.querySelector(".rule-icon").textContent =
      valid ? "✓" : "○";

    if (!valid) {
      allValid = false;
    }

  });

  return allValid;

}


password.addEventListener("input", () => {

  checkPassword();

  checkConfirmPassword();

});


// ================================================
// 5. CONFIRM PASSWORD
// ================================================

function checkConfirmPassword() {

  const msg = document.getElementById("confirmMessage");

  if (!confirmPassword.value) {

    msg.textContent = "";

    msg.className = "field-message";

    return false;

  }

  const match = password.value === confirmPassword.value;

  msg.textContent = match
    ? "Passwords match."
    : "Passwords do not match.";

  msg.className = match
    ? "field-message success"
    : "field-message error";

  return match;

}


confirmPassword.addEventListener(
  "input",
  checkConfirmPassword
);


// ================================================
// 6. MOBILE VALIDATION
// ================================================

mobile.addEventListener("input", function () {

  this.value = this.value.replace(/\D/g, "").slice(0, 10);

  const msg = document.getElementById("mobileMessage");

  if (!this.value) {

    msg.textContent = "";

    msg.className = "field-message";

    return;

  }

  const valid = /^[6-9]\d{9}$/.test(this.value);

  msg.textContent = valid
    ? "Valid mobile number."
    : "Enter a valid 10-digit Indian mobile number.";

  msg.className = valid
    ? "field-message success"
    : "field-message error";

});


// ================================================
// 7. DOB VALIDATION
// ================================================

function getLocalDate() {

  const today = new Date();

  const year = today.getFullYear();

  const month = String(today.getMonth() + 1).padStart(2, "0");

  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;

}


dob.max = getLocalDate();


dob.addEventListener("change", function () {

  const msg = document.getElementById("dobMessage");

  if (this.value && this.value > getLocalDate()) {

    msg.textContent = "Date of birth cannot be in the future.";

    msg.className = "field-message error";

  } else {

    msg.textContent = "";

    msg.className = "field-message";

  }

});


// ================================================
// 8. MESSAGE FUNCTION
// ================================================

function showMessage(message, type) {

  formMessage.textContent = message;

  formMessage.className = "message " + type;

}


// ================================================
// 9. FORM VALIDATION
// ================================================

function validateForm() {

  const nameValue = fullName.value.trim();

  const mobileValue = mobile.value.trim();

  const emailValue = email.value.trim();

  const dobValue = dob.value;

  if (
    !nameValue ||
    !mobileValue ||
    !emailValue ||
    !gender.value ||
    !dobValue ||
    !password.value ||
    !confirmPassword.value
  ) {

    showMessage(
      "Please complete all required fields.",
      "error"
    );

    return false;

  }


  if (nameValue.length < 2) {

    showMessage(
      "Please enter a valid full name.",
      "error"
    );

    return false;

  }


  if (!/^[6-9]\d{9}$/.test(mobileValue)) {

    showMessage(
      "Please enter a valid mobile number.",
      "error"
    );

    return false;

  }


  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {

    showMessage(
      "Please enter a valid email address.",
      "error"
    );

    return false;

  }


  if (!checkPassword()) {

    showMessage(
      "Please fulfil all password requirements.",
      "error"
    );

    return false;

  }


  if (!checkConfirmPassword()) {

    showMessage(
      "Your passwords do not match.",
      "error"
    );

    return false;

  }


  if (dobValue > getLocalDate()) {

    showMessage(
      "Please enter a valid date of birth.",
      "error"
    );

    return false;

  }


  if (!terms.checked) {

    showMessage(
      "Please accept Terms & Conditions.",
      "error"
    );

    return false;

  }


  if (
    typeof grecaptcha === "undefined" ||
    !grecaptcha.getResponse()
  ) {

    showMessage(
      "Please complete the reCAPTCHA verification.",
      "error"
    );

    return false;

  }


  return true;

}


// ================================================
// 10. REGISTER FORM SUBMISSION
// ================================================

form.addEventListener("submit", async function (event) {

  event.preventDefault();

  showMessage("", "error");

  if (!validateForm()) {
    return;
  }


  // Check API configuration

  if (
    !API_URL ||
    API_URL === "PASTE_YOUR_APPS_SCRIPT_WEB_APP_URL_HERE"
  ) {

    showMessage(
      "API URL is not configured yet.",
      "error"
    );

    return;

  }


  // Disable button during request

  registerBtn.disabled = true;

  registerBtn.textContent = "Creating Account...";


  // Collect registration data

  const registrationData = {

    action: "registerUser",

    fullName: fullName.value.trim(),

    mobile: mobile.value.trim(),

    email: email.value.trim().toLowerCase(),

    gender: gender.value,

    dob: dob.value,

    password: password.value,

    confirmPassword: confirmPassword.value,

    recaptchaToken: grecaptcha.getResponse()

  };


  try {

    const response = await fetch(API_URL, {

      method: "POST",

      redirect: "follow",

      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },

      body: JSON.stringify(registrationData)

    });


    if (!response.ok) {

      throw new Error("Server connection failed.");

    }


    const result = await response.json();


    if (result.success === true) {

      showMessage(
        "You're registered successfully!",
        "success"
      );

      registerBtn.textContent = "Registration Successful";

      // Clear password fields

      password.value = "";

      confirmPassword.value = "";

      // Reset CAPTCHA

      if (typeof grecaptcha !== "undefined") {
        grecaptcha.reset();
      }

      // Redirect to login page

      setTimeout(() => {

        window.location.href = "login.html";

      }, 2000);

      return;

    }


    showMessage(
      result.message || "Registration failed. Please try again.",
      "error"
    );


  } catch (error) {

    console.error("Registration Error:", error);

    showMessage(
      "Unable to connect to the server. Please try again.",
      "error"
    );

    if (typeof grecaptcha !== "undefined") {
      grecaptcha.reset();
    }

  } finally {

    if (formMessage.classList.contains("error")) {

      registerBtn.disabled = false;

      registerBtn.textContent = "Create Account";

    }

  }

});
