 document.getElementById("loginForm")
      .addEventListener("submit", function(event) {

        event.preventDefault();

        if (typeof grecaptcha === "undefined" ||
            !grecaptcha.getResponse()) {
          alert("Please complete Google reCAPTCHA.");
          return;
        }

        alert("Login form validated. Backend authentication is not connected yet.");

      });