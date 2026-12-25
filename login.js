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
document.querySelectorAll("a[data-pdf]").forEach(a => {
  const url = PDFS[a.dataset.pdf];
  if (url) {
    a.href = url;
    a.target = "_blank";
  } else {
    console.warn("URL nahi mila:", a.dataset.pdf);
  }
});
