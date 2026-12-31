const form = document.getElementById("registerForm");

    const password = document.getElementById("password");
    const confirmPassword = document.getElementById("confirmPassword");

    const formMessage = document.getElementById("formMessage");
    const registerBtn = document.getElementById("registerBtn");

    // Password visibility
    document.querySelectorAll(".toggle-password").forEach(button => {
      button.addEventListener("click", () => {
        const target = document.getElementById(button.dataset.target);

        const hidden = target.type === "password";

        target.type = hidden ? "text" : "password";
        button.textContent = hidden ? "Hide" : "Show";
      });
    });

    // Password rules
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
        element.classList.toggle("invalid", value.length > 0 && !valid);

        element.querySelector(".rule-icon").textContent =
          valid ? "✓" : "○";

        if (!valid) allValid = false;
      });

      return allValid;
    }

    password.addEventListener("input", () => {
      checkPassword();
      checkConfirmPassword();
    });

    // Confirm password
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

    confirmPassword.addEventListener("input", checkConfirmPassword);

    // Mobile validation
    document.getElementById("mobile").addEventListener("input", function () {
      this.value = this.value.replace(/\D/g, "").slice(0, 10);

      const msg = document.getElementById("mobileMessage");

      if (!this.value) {
        msg.textContent = "";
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

    // DOB validation
    const dobInput = document.getElementById("dob");

    // Do not allow a future date.
    dobInput.max = new Date().toISOString().split("T")[0];

    dobInput.addEventListener("change", function () {
      const msg = document.getElementById("dobMessage");

      if (this.value && this.value > dobInput.max) {
        msg.textContent = "Date of birth cannot be in the future.";
        msg.className = "field-message error";
      } else {
        msg.textContent = "";
      }
    });

    // Form submission validation
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      formMessage.className = "message";
      formMessage.textContent = "";

      const fullName = document.getElementById("fullName").value.trim();
      const mobile = document.getElementById("mobile").value.trim();
      const email = document.getElementById("email").value.trim();
      const gender = document.getElementById("gender").value;
      const dob = dobInput.value;

      if (!fullName || !mobile || !email || !gender || !dob ||
          !password.value || !confirmPassword.value) {
        showMessage("Please complete all required fields.", "error");
        return;
      }

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        showMessage("Please enter a valid mobile number.", "error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showMessage("Please enter a valid email address.", "error");
        return;
      }

      if (!checkPassword()) {
        showMessage("Please fulfil all password requirements.", "error");
        return;
      }

      if (!checkConfirmPassword()) {
        showMessage("Your passwords do not match.", "error");
        return;
      }

      if (dob > dobInput.max) {
        showMessage("Please enter a valid date of birth.", "error");
        return;
      }

      if (!document.getElementById("terms").checked) {
        showMessage("Please accept Terms & Conditions.", "error");
        return;
      }

      if (typeof grecaptcha === "undefined" ||
          !grecaptcha.getResponse()) {
        showMessage("Please complete the reCAPTCHA verification.", "error");
        return;
      }

      // Backend connection will be added in the next step.
      showMessage(
        "Validation successful. Backend connection is pending.",
        "success"
      );
    });

    function showMessage(text, type) {
      formMessage.textContent = text;
      formMessage.className = "message " + type;
    }
