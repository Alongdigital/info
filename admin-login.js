document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("adminLoginForm");
    const togglePassBtn = document.getElementById("togglePassBtn");
    const passInput = document.getElementById("adminPassword");
    const messageBox = document.getElementById("loginMessage");
    const loginSubmitBtn = document.getElementById("loginSubmitBtn");

    const googleBox = document.getElementById("googleRecaptchaBox");
    const customBox = document.getElementById("customCaptchaBox");
    const captchaCodeEl = document.getElementById("captchaCodeDisplay");
    const captchaInput = document.getElementById("captchaInput");
    const refreshCaptchaBtn = document.getElementById("refreshCaptchaBtn");

    let currentCaptcha = "";
    let useGoogleRecaptcha = false;
    let recaptchaWidgetId = null;

    // Generate random 5-character alphanumeric captcha
    function generateCaptcha() {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        let code = "";
        for (let i = 0; i < 5; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        currentCaptcha = code;
        captchaCodeEl.textContent = code;
        captchaInput.value = "";
    }

    // Initialize reCAPTCHA if siteKey is provided in asset.js
    function initCaptchaMode() {
        const siteKey = (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.security?.recaptchaSiteKey)
            ? SYSTEM_ASSETS.security.recaptchaSiteKey.trim()
            : "";

        if (siteKey && typeof grecaptcha !== "undefined" && typeof grecaptcha.render === "function") {
            useGoogleRecaptcha = true;
            googleBox.classList.remove("hidden");
            customBox.classList.add("hidden");
            captchaInput.required = false;

            try {
                recaptchaWidgetId = grecaptcha.render("recaptchaWidget", { sitekey: siteKey });
            } catch {
                useGoogleRecaptcha = false;
                googleBox.classList.add("hidden");
                customBox.classList.remove("hidden");
                captchaInput.required = true;
                generateCaptcha();
            }
        } else {
            useGoogleRecaptcha = false;
            googleBox.classList.add("hidden");
            customBox.classList.remove("hidden");
            captchaInput.required = true;
            generateCaptcha();
        }
    }

    setTimeout(initCaptchaMode, 250);

    refreshCaptchaBtn.addEventListener("click", generateCaptcha);

    // Show / Hide Password
    togglePassBtn.addEventListener("click", () => {
        const isPass = passInput.type === "password";
        passInput.type = isPass ? "text" : "password";
        togglePassBtn.textContent = isPass ? "🙈" : "👁️";
    });

    function showMessage(text, type = "error") {
        messageBox.textContent = text;
        messageBox.className = `message-box ${type === "success" ? "message-success" : "message-error"}`;
        messageBox.classList.remove("hidden");
    }

    loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        messageBox.classList.add("hidden");

        const userId = document.getElementById("adminUserId").value.trim();
        const password = passInput.value;

        // Verify Captcha
        let captchaToken = "";
        if (useGoogleRecaptcha && recaptchaWidgetId !== null) {
            captchaToken = grecaptcha.getResponse(recaptchaWidgetId);
            if (!captchaToken) {
                showMessage("Please complete the Google reCAPTCHA verification.", "error");
                return;
            }
        } else {
            const enteredCode = captchaInput.value.trim().toUpperCase();
            if (enteredCode !== currentCaptcha) {
                showMessage("Captcha code did not match. Please try again.", "error");
                generateCaptcha();
                return;
            }
            captchaToken = "LOCAL_CAPTCHA_VERIFIED";
        }

        loginSubmitBtn.disabled = true;
        loginSubmitBtn.textContent = "Verifying...";

        try {
            const loginApiUrl = (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.apis?.adminLoginEndpoint)
                ? SYSTEM_ASSETS.apis.adminLoginEndpoint
                : null;

            const dashboardUrl = (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.pages?.adminDashboard)
                ? SYSTEM_ASSETS.pages.adminDashboard
                : "admin-dashboard.html";

            let authenticated = false;
            let sessionToken = "";

            if (loginApiUrl && loginApiUrl.startsWith("http")) {
                const res = await fetch(loginApiUrl, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        action: "adminLogin",
                        userId,
                        password,
                        captchaToken
                    })
                });
                const result = await res.json();
                if (result.success) {
                    authenticated = true;
                    sessionToken = result.token || "APPS_SCRIPT_SESSION";
                } else {
                    throw new Error(result.message || "Invalid credentials.");
                }
            } else {
                // Local preview fallback credentials (replace with backend auth in production)
                const demoUser = SYSTEM_ASSETS?.security?.demoAdminId || "ADMIN01";
                const demoPass = SYSTEM_ASSETS?.security?.demoAdminPass || "Admin@123";

                if (userId === demoUser && password === demoPass) {
                    authenticated = true;
                    sessionToken = "LOCAL_PREVIEW_TOKEN";
                } else {
                    throw new Error("Invalid User ID or Password. (Preview: ADMIN01 / Admin@123)");
                }
            }

            if (authenticated) {
                sessionStorage.setItem("adminAuthToken", sessionToken);
                sessionStorage.setItem("adminUserId", userId);
                showMessage("Login successful! Redirecting to Admin Dashboard...", "success");

                setTimeout(() => {
                    window.location.href = dashboardUrl;
                }, 700);
            }
        } catch (err) {
            showMessage(err.message || "Login failed.", "error");
            if (useGoogleRecaptcha && recaptchaWidgetId !== null) {
                grecaptcha.reset(recaptchaWidgetId);
            } else {
                generateCaptcha();
            }
        } finally {
            loginSubmitBtn.disabled = false;
            loginSubmitBtn.textContent = "Login to Dashboard";
        }
    });
});
