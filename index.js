
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // 1. ELEMENT SELECTION
    // =================================

    const soundToggle = document.getElementById("soundToggle");

    const soundElements = document.querySelectorAll("[data-sound]");

    const navItems = document.querySelectorAll(".nav-item");

    const moduleCards = document.querySelectorAll(".fluid-card");


    // =================================
    // 2. SOUND SETTINGS
    // =================================

    let soundEnabled = true;
    let audioContext = null;

    function playSound(frequency = 650) {

        if (!soundEnabled) return;

        try {

            audioContext = audioContext || new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

            if (audioContext.state === "suspended") {
                audioContext.resume();
            }

            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();

            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);

            oscillator.type = "sine";

            oscillator.frequency.setValueAtTime(
                frequency,
                audioContext.currentTime
            );

            gainNode.gain.setValueAtTime(
                0.04,
                audioContext.currentTime
            );

            gainNode.gain.exponentialRampToValueAtTime(
                0.001,
                audioContext.currentTime + 0.07
            );

            oscillator.start();

            oscillator.stop(
                audioContext.currentTime + 0.07
            );

        } catch (error) {

            console.warn("Sound unavailable:", error);

        }
    }


    // =================================
    // 3. SOUND TOGGLE
    // =================================

    function updateSoundButton() {

        if (!soundToggle) return;

        soundToggle.textContent = soundEnabled
            ? "🔊 Sound: ON"
            : "🔇 Sound: OFF";

    }

    if (soundToggle) {

        updateSoundButton();

        soundToggle.addEventListener("click", function () {

            soundEnabled = !soundEnabled;

            updateSoundButton();

            if (soundEnabled) {
                playSound(750);
            }

        });

    }


    // =================================
    // 4. CLICK SOUND
    // =================================

    soundElements.forEach(function (element) {

        if (element.id === "soundToggle") return;

        element.addEventListener("click", function () {

            playSound(600);

        });

    });


    // =================================
    // 5. SIDEBAR ACTIVE NAVIGATION
    // =================================

    navItems.forEach(function (item) {

        item.addEventListener("click", function () {

            navItems.forEach(function (nav) {

                nav.classList.remove("active");

            });

            item.classList.add("active");

        });

    });


    // =================================
    // 6. MODULE CARD INTERACTIONS
    // =================================

    moduleCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.transition =
                "transform 0.25s ease, box-shadow 0.25s ease";

        });

    });


    // =================================
    // 7. INITIALIZATION
    // =================================

    updateSoundButton();

    console.log("Along Digital Dashboard Initialized");

});
