
/* =================================
   ELEMENT SELECTION
================================= */

const wrapper = document.getElementById("dashboardWrapper");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("sidebarOverlay");
const soundToggle = document.getElementById("soundToggle");

const MOBILE_WIDTH = 650;

let soundEnabled = true;
let audioContext = null;


/* =================================
   DEVICE CHECK
================================= */

function isMobile() {
    return window.matchMedia(
        `(max-width: ${MOBILE_WIDTH}px)`
    ).matches;
}


/* =================================
   SIDEBAR STATE
================================= */

function setSidebarState(open) {

    if (isMobile()) {

        document.body.classList.toggle(
            "sidebar-open",
            open
        );

        menuBtn.setAttribute(
            "aria-expanded",
            String(open)
        );

    } else {

        wrapper.classList.toggle(
            "sidebar-collapsed",
            !open
        );

        menuBtn.setAttribute(
            "aria-expanded",
            String(open)
        );

    }

}


/* =================================
   SIDEBAR TOGGLE
================================= */

function toggleSidebar() {

    if (isMobile()) {

        const isOpen =
            document.body.classList.contains("sidebar-open");

        setSidebarState(!isOpen);

    } else {

        const isCollapsed =
            wrapper.classList.contains("sidebar-collapsed");

        setSidebarState(isCollapsed);

    }

}


/* =================================
   MENU BUTTON
================================= */

menuBtn.addEventListener("click", () => {

    toggleSidebar();

});


/* =================================
   OVERLAY CLICK
================================= */

overlay.addEventListener("click", () => {

    setSidebarState(false);

});


/* =================================
   ESCAPE KEY
================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        setSidebarState(false);

    }

});


/* =================================
   WINDOW RESIZE
================================= */

let previousMobileState = isMobile();

window.addEventListener("resize", () => {

    const currentMobileState = isMobile();

    if (currentMobileState !== previousMobileState) {

        document.body.classList.remove("sidebar-open");

        wrapper.classList.remove("sidebar-collapsed");

        menuBtn.setAttribute("aria-expanded", "false");

        previousMobileState = currentMobileState;

    }

});


/* =================================
   CLOSE MENU AFTER NAVIGATION
================================= */

document.querySelectorAll(".nav-item").forEach(link => {

    link.addEventListener("click", () => {

        if (isMobile()) {

            setSidebarState(false);

        }

    });

});


/* =================================
   ACTIVE NAVIGATION
================================= */

function setActiveNavigation() {

    const currentPage =
        window.location.pathname
            .split("/")
            .pop()
            .toLowerCase() || "index.html";

    document.querySelectorAll(".nav-item").forEach(link => {

        const page = link.dataset.page.toLowerCase();

        const active = page === currentPage;

        link.classList.toggle("active", active);

        if (active) {

            link.setAttribute("aria-current", "page");

        } else {

            link.removeAttribute("aria-current");

        }

    });

}

setActiveNavigation();


/* =================================
   SOUND SYSTEM
================================= */

function playSound(frequency = 650) {

    if (!soundEnabled) return;

    try {

        const AudioContextClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioContextClass) return;

        if (!audioContext) {

            audioContext = new AudioContextClass();

        }

        if (audioContext.state === "suspended") {

            audioContext.resume().catch(() => {});

        }

        if (audioContext.state !== "running") return;

        const oscillator = audioContext.createOscillator();

        const gain = audioContext.createGain();

        oscillator.type = "sine";

        oscillator.frequency.setValueAtTime(
            frequency,
            audioContext.currentTime
        );

        gain.gain.setValueAtTime(
            0.04,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.07
        );

        oscillator.connect(gain);

        gain.connect(audioContext.destination);

        oscillator.start();

        oscillator.stop(
            audioContext.currentTime + 0.08
        );

        oscillator.onended = () => {

            oscillator.disconnect();

            gain.disconnect();

        };

    } catch (error) {

        console.warn("Sound unavailable:", error);

    }

}


/* =================================
   SOUND BUTTON UPDATE
================================= */

function updateSoundButton() {

    soundToggle.textContent = soundEnabled
        ? "🔊 Sound: ON"
        : "🔇 Sound: OFF";

    soundToggle.setAttribute(
        "aria-pressed",
        String(soundEnabled)
    );

}


/* =================================
   SOUND TOGGLE
================================= */

soundToggle.addEventListener("click", () => {

    soundEnabled = !soundEnabled;

    updateSoundButton();

    if (soundEnabled) {

        playSound(750);

    }

});


/* =================================
   CLICK SOUND EVENTS
================================= */

document.querySelectorAll(
    ".nav-item, .fluid-card, .menu-btn"
).forEach(element => {

    element.addEventListener("click", () => {

        playSound(650);

    });

});


/* =================================
   INITIALIZATION
================================= */

updateSoundButton();

setSidebarState(false);
