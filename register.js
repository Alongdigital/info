 document.getElementById("registerForm")
      .addEventListener("submit", function(event) {

        event.preventDefault();

        const password =
          document.getElementById("password").value;

        const confirmPassword =
          document.getElementById("confirmPassword").value;

        if (password !== confirmPassword) {
          alert("Passwords do not match.");
          return;
        }

        if (typeof grecaptcha === "undefined" ||
            !grecaptcha.getResponse()) {
          alert("Please complete the Google reCAPTCHA.");
          return;
        }

        alert("Form validated. Backend registration is not connected yet.");
      });
  document.getElementById("year").textContent = new Date().getFullYear();
}
const terms = document.getElementById("terms");

pages.forEach(page => {
  const a = document.createElement("a");
  a.href = page.link;
  a.textContent = page.name;
  terms.append(a, " ");
});
