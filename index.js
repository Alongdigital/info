document.addEventListener("DOMContentLoaded", () => {
    let soundEnabled = true;
    const soundToggleBtn = document.getElementById("soundToggle");

    // Web Audio API Synthesizer (No external MP3 required)
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

    function playTone(freq = 520, duration = 0.08, type = "sine") {
        if (!soundEnabled) return;
        if (audioCtx.state === "suspended") {
            audioCtx.resume();
        }

        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();

        oscillator.type = type;
        oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(freq * 1.4, audioCtx.currentTime + duration);

        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);

        oscillator.start();
        oscillator.stop(audioCtx.currentTime + duration);
    }

    // Toggle Sound ON/OFF
    soundToggleBtn.addEventListener("click", () => {
        soundEnabled = !soundEnabled;
        soundToggleBtn.textContent = soundEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
        if (soundEnabled) playTone(660, 0.1, "triangle");
    });

    // Attach Hover & Click Sound Effects to Interactive Elements
    const interactiveElements = document.querySelectorAll("[data-sound]");
    interactiveElements.forEach((el) => {
        el.addEventListener("mouseenter", () => {
            playTone(440, 0.05, "sine");
        });

        el.addEventListener("click", () => {
            playTone(720, 0.12, "triangle");
        });
    });

    // Sync dynamic links from asset.js if configured
    if (typeof SYSTEM_ASSETS !== "undefined" && SYSTEM_ASSETS.modules) {
        const cards = document.querySelectorAll(".fluid-card");
        cards.forEach((card, idx) => {
            if (SYSTEM_ASSETS.modules[idx] && SYSTEM_ASSETS.modules[idx].url) {
                card.href = SYSTEM_ASSETS.modules[idx].url;
            }
        });
    }
});
