// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ===== DOM ELEMENTS =====
const breathingCircle = document.getElementById("breathingCircle");
const durationSelect = document.getElementById("duration");
const soundSelect = document.getElementById("sound");
const startBtn = document.getElementById("startMindfulness");
const endBtn = document.getElementById("endMindfulness");
const sessionCountEl = document.getElementById("sessionCount");
const bgAudio = document.getElementById("bgAudio");

let totalSessions = localStorage.getItem("mindfulnessSessions") || 0;
sessionCountEl.textContent = totalSessions;

// Session variables
let breatheInterval;
let sessionTimer;
let isSessionActive = false;

// ===== SESSION LOGIC =====
startBtn.addEventListener("click", () => {
    if (isSessionActive) return; // Prevent multiple sessions

    let sessionTime = parseInt(durationSelect.value);
    let soundChoice = soundSelect.value;

    // Update UI
    isSessionActive = true;
    startBtn.style.display = "none";
    endBtn.style.display = "inline-block";
    durationSelect.disabled = true;
    soundSelect.disabled = true;

    // Play background sound
    playSound(soundChoice);

    let timer = sessionTime;

    function breathingCycle() {
        breathingCircle.textContent = "Breathe In";
        breathingCircle.classList.add("breathe-in");
        breathingCircle.classList.remove("breathe-out");

        setTimeout(() => {
            breathingCircle.textContent = "Hold";
            breathingCircle.classList.remove("breathe-in");
            breathingCircle.classList.remove("breathe-out");
        }, 4000); // Hold after inhale

        setTimeout(() => {
            breathingCircle.textContent = "Breathe Out";
            breathingCircle.classList.add("breathe-out");
        }, 6000); // Exhale starts

        setTimeout(() => {
            breathingCircle.classList.remove("breathe-out");
        }, 10000); // Cycle resets
    }

    breathingCycle();
    breatheInterval = setInterval(breathingCycle, 10000); // Full cycle 10s

    // Countdown for session end
    sessionTimer = setInterval(() => {
        timer--;
        if (timer <= 0) {
            endSession();
        }
    }, 1000);
});

// ===== END SESSION LOGIC =====
endBtn.addEventListener("click", () => {
    endSession();
});

function endSession() {
    // Clear intervals
    if (breatheInterval) clearInterval(breatheInterval);
    if (sessionTimer) clearInterval(sessionTimer);
    
    // Stop audio
    bgAudio.pause();
    
    // Reset UI
    breathingCircle.textContent = "Session Complete 🎉";
    breathingCircle.classList.remove("breathe-in", "breathe-out");
    
    // Reset buttons and controls
    isSessionActive = false;
    startBtn.style.display = "inline-block";
    endBtn.style.display = "none";
    durationSelect.disabled = false;
    soundSelect.disabled = false;

    // Save completed session
    totalSessions++;
    localStorage.setItem("mindfulnessSessions", totalSessions);
    sessionCountEl.textContent = totalSessions;

    // Reset breathing circle after a moment
    setTimeout(() => {
        breathingCircle.textContent = "Ready to begin";
    }, 3000);
}

// ===== SOUND PLAYER =====
function playSound(choice) {
    const sounds = {
        ocean: "Audio/ocean.mp3",
        rain: "Audio/rain.mp3",
        forest: "Audio/forest.mp3"
    };

    if (choice === "none") {
        bgAudio.pause();
        return;
    }

    bgAudio.src = sounds[choice];
    bgAudio.volume = 0.5;
    bgAudio.play();
}
