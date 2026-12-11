
/* =====================================
   ALONG DIGITAL SOLUTIONS
   DASHBOARD JAVASCRIPT
===================================== */

document.addEventListener("DOMContentLoaded", function () {

    const dashboard = document.getElementById("dashboardWrapper");
    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("sidebarOverlay");
    const soundToggle = document.getElementById("soundToggle");
    const navLinks = document.querySelectorAll(".nav-item");

    let soundEnabled = true;
    let audioContext = null;

    /* =====================================
       SIDEBAR CONTROL
    ===================================== */

    function isMobile() {
        return window.innerWidth <= 650;
    }

    function openSidebar() {
        if (isMobile()) {
            document.body.classList.add("sidebar-open");
        } else {
            dashboard.classList.remove("sidebar-collapsed");
        }
    }

    function closeSidebar() {
        if (isMobile()) {
            document.body.classList.remove("sidebar-open");
        } else {
            dashboard.classList.add("sidebar-collapsed");
        }
    }

    function toggleSidebar() {
        if (isMobile()) {
            document.body.classList.toggle("sidebar-open");
        } else {
            dashboard.classList.toggle("sidebar-collapsed");
        }

        playClickSound();
    }

    if (menuBtn) {
        menuBtn.addEventListener("click", toggleSidebar);
    }

    if (overlay) {
        overlay.addEventListener("click", function () {
            closeSidebar();
        });
    }

    /* Close sidebar with Escape key */

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            document.body.classList.remove("sidebar-open");
        }
    });

    /* Reset mobile sidebar state on resize */

    window.addEventListener("resize", function () {
        if (!isMobile()) {
            document.body.classList.remove("sidebar-open");
        }
    });

    /* =====================================
       NAVIGATION ACTIVE STATE
    ===================================== */

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.forEach(function (item) {
                item.classList.remove("active");
            });

            this.classList.add("active");

            if (isMobile()) {
                document.body.classList.remove("sidebar-open");
            }

            playClickSound();
        });

    });

    /* =====================================
       SOUND SYSTEM
    ===================================== */

    function playClickSound() {

        if (!soundEnabled) return;

        try {

            const AudioContextClass =
                window.AudioContext || window.webkitAudioContext;

            if (!AudioContextClass) return;

            if (!audioContext) {
                audioContext = new AudioContextClass();
            }

            if (audioContext.state === "suspended") {
                audioContext.resume();
            }

            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.type = "sine";
            oscillator.frequency.setValueAtTime(
                650,
                audioContext.currentTime
            );

            gainNode.gain.setValueAtTime(
                0.035,
                audioContext.currentTime
            );

            gainNode.gain.exponentialRampToValueAtTime(
                0.001,
                audioContext.currentTime + 0.07
            );

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.07);

        } catch (error) {
            console.log("Sound unavailable:", error);
        }
    }

    /* =====================================
       SOUND TOGGLE
    ===================================== */

    function updateSoundButton() {

        if (!soundToggle) return;

        soundToggle.textContent = soundEnabled ? "🔊" : "🔇";

        soundToggle.setAttribute(
            "aria-label",
            soundEnabled ? "Turn sound off" : "Turn sound on"
        );

        soundToggle.setAttribute(
            "title",
            soundEnabled ? "Sound On" : "Sound Off"
        );
    }

    if (soundToggle) {

        updateSoundButton();

        soundToggle.addEventListener("click", function () {

            soundEnabled = !soundEnabled;

            updateSoundButton();

            if (soundEnabled) {
                playClickSound();
            }

        });

    }

    /* =====================================
       INITIAL SETUP
    ===================================== */

    if (dashboard && isMobile()) {
        dashboard.classList.remove("sidebar-collapsed");
    }

});
