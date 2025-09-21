// ===== MOBILE MENU TOGGLE =====
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// ===== DEBUGGING & ERROR CHECKING =====
console.log("🏋️ Workout Generator Debug: Script loaded successfully");

// Check if localStorage is available
function checkWorkoutLocalStorage() {
    try {
        const testKey = 'workout-localStorage-test';
        localStorage.setItem(testKey, 'test');
        localStorage.removeItem(testKey);
        console.log("✅ Workout localStorage is available and working");
        return true;
    } catch (e) {
        console.error("❌ Workout localStorage is not available:", e);
        return false;
    }
}

// Debug function to display all workout plans
function debugWorkoutPlans() {
    try {
        const plans = JSON.parse(localStorage.getItem("workoutPlans") || "[]");
        console.log("🏋️ Total workout plans:", plans.length);
        console.table(plans);
        return plans;
    } catch (e) {
        console.error("❌ Error reading workout plans:", e);
        return [];
    }
}

// Initialize debugging
checkWorkoutLocalStorage();
console.log("📊 Current workout plans:", debugWorkoutPlans());

// ===== SAMPLE WORKOUT DATA =====
const workouts = [
    { name: "Push-Ups", bodyPart: "arms", equipment: "none", image: "Images/Workout/pushup.png" },
    { name: "Squats", bodyPart: "legs", equipment: "none", image: "Images/Workout/Squats.png" },
    { name: "Jumping Jacks", bodyPart: "full-body", equipment: "none", image: "Images/Workout/Jumping Jacks.jpg" },
    { name: "Plank", bodyPart: "core", equipment: "mat", image: "Images/Workout/plank2.jpg" },
    { name: "Lunges", bodyPart: "legs", equipment: "none", image: "Images/Workout/Lunges.jpg" },
    { name: "Burpees", bodyPart: "full-body", equipment: "none", image: "Images/Workout/Burpees.jpg" },
    { name: "Mountain Climbers", bodyPart: "full-body", equipment: "none", image: "Images/Workout/mountain-climbers.png" },
    { name: "Yoga Stretch", bodyPart: "full-body", equipment: "mat", image: "Images/Workout/Yoga Stretch.jpg" },
    { name: "Bicycle Crunches", bodyPart: "core", equipment: "none", image: "Images/Workout/Bicycle Crunches.jpg" },
    { name: "High Knees", bodyPart: "full-body", equipment: "none", image: "Images/Workout/High Knees.jpg" },
    { name: "Bicep Curls", bodyPart: "arms", equipment: "dumbbells", image: "Images/Workout/Bicep Curls.jpg" },
    { name: "Resistance Band Rows", bodyPart: "arms", equipment: "resistance-band", image: "Images/Workout/Resistance Band Rows.jpeg" }
];

// ===== DOM ELEMENTS =====
const bodyPartSelect = document.getElementById("bodyPart");
const equipmentSelect = document.getElementById("equipment");
const generateBtn = document.getElementById("generateBtn");
const exerciseList = document.getElementById("exerciseList");

const timerSection = document.getElementById("timerSection");
const currentExerciseEl = document.getElementById("currentExercise");
const timerCircle = document.getElementById("timerCircle");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const skipBtn = document.getElementById("skipBtn");
const progressFill = document.getElementById("progressFill");

// Audio elements
const timerBeep = document.getElementById("timerBeep");
const exerciseComplete = document.getElementById("exerciseComplete");

let currentWorkout = [];
let currentIndex = 0;
let timerInterval;
let timer, currentIdx = 0, exercisesArr = [];
let isPaused = false;
let timeRemaining = 30;

// ===== GENERATE WORKOUT =====
generateBtn.addEventListener("click", () => {
    console.log("🚀 Generate workout button clicked");
    
    const bodyPart = bodyPartSelect.value;
    const equipment = equipmentSelect.value;
    
    console.log("🎯 Filters applied:", { bodyPart, equipment });

    let filtered = workouts.filter(ex => {
        const matchesBodyPart = bodyPart === "any" || ex.bodyPart === bodyPart;
        const matchesEquipment = equipment === "any" || ex.equipment === equipment;
        return matchesBodyPart && matchesEquipment;
    });
    
    console.log("🔍 Filtered workouts found:", filtered.length);

    if (filtered.length === 0) {
        console.warn("⚠️ No workouts found for selection");
        alert("No workouts found for your selection. Try different filters!");
        return;
    }

    // Randomly select 3-5 exercises
    const workoutSize = Math.min(filtered.length, Math.floor(Math.random() * 3) + 3); // 3-5 exercises
    filtered = shuffleArray(filtered).slice(0, workoutSize);
    console.log("✅ Final workout selection:", filtered.map(ex => ex.name));

    currentWorkout = filtered;
    currentIndex = 0;
    displayWorkout(filtered);
    
    // Store workout plan in localStorage
    saveWorkoutPlan(filtered, bodyPart, equipment);
});

// ===== DISPLAY WORKOUT PLAN =====
function displayWorkout(workouts) {
    exerciseList.innerHTML = "";
    workouts.forEach(ex => {
        const li = document.createElement("li");
        li.innerHTML = `
            <img src="${ex.image}" alt="${ex.name}">
            <span>${ex.name}</span>
        `;
        exerciseList.appendChild(li);
    });
    
    // Show timer section when workout is generated
    timerSection.style.display = "block";
}

// ===== TIMER FUNCTIONALITY =====
startBtn.addEventListener("click", () => {
    if (currentWorkout.length === 0) {
        alert("Please generate a workout first!");
        return;
    }
    currentIdx = 0;
    exercisesArr = currentWorkout.map(ex => ex.name);
    startExercise();
});

pauseBtn.addEventListener("click", () => {
    if (isPaused) {
        resumeTimer();
    } else {
        pauseTimer();
    }
});

skipBtn.addEventListener("click", () => {
    clearInterval(timer);
    playSound('complete');
    currentIdx++;
    startExercise();
});

function startExercise() {
    if (currentIdx >= exercisesArr.length) {
        completeWorkout();
        return;
    }
    
    // Reset UI state
    isPaused = false;
    timeRemaining = 30;
    startBtn.style.display = "none";
    pauseBtn.style.display = "inline-block";
    skipBtn.style.display = "inline-block";
    
    // Update exercise name
    currentExerciseEl.textContent = `Exercise ${currentIdx + 1}: ${exercisesArr[currentIdx]}`;
    
    // Reset timer circle
    timerCircle.textContent = timeRemaining;
    timerCircle.className = "timer-circle";
    progressFill.style.width = "100%";
    
    // Start countdown
    runTimer();
}

function runTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(timer);
            playSound('complete');
            currentIdx++;
            setTimeout(() => startExercise(), 1000); // Brief pause between exercises
        }
    }, 1000);
}

function updateTimerDisplay() {
    timerCircle.textContent = timeRemaining;
    
    // Update progress bar
    const progressPercent = (timeRemaining / 30) * 100;
    progressFill.style.width = progressPercent + "%";
    
    // Add visual effects based on time remaining
    if (timeRemaining <= 5 && timeRemaining > 0) {
        timerCircle.className = "timer-circle warning";
        playSound('beep');
    } else if (timeRemaining > 5) {
        timerCircle.className = "timer-circle counting";
    }
    
    if (timeRemaining === 0) {
        timerCircle.className = "timer-circle complete";
        timerCircle.textContent = "✓";
    }
}

function pauseTimer() {
    clearInterval(timer);
    isPaused = true;
    pauseBtn.textContent = "Resume";
    timerCircle.style.animationPlayState = "paused";
}

function resumeTimer() {
    isPaused = false;
    pauseBtn.textContent = "Pause";
    timerCircle.style.animationPlayState = "running";
    runTimer();
}

function completeWorkout() {
    currentExerciseEl.textContent = "🎉 Workout Complete! Great Job! 🎉";
    timerCircle.textContent = "💪";
    timerCircle.className = "timer-circle complete";
    progressFill.style.width = "100%";
    
    // Reset buttons
    startBtn.style.display = "inline-block";
    pauseBtn.style.display = "none";
    skipBtn.style.display = "none";
    
    playSound('complete');
    
    // Celebration animation
    setTimeout(() => {
        timerCircle.style.animation = "success-bounce 1s ease";
    }, 500);
}

function playSound(type) {
    try {
        if (type === 'beep' && timerBeep) {
            timerBeep.currentTime = 0;
            timerBeep.play().catch(e => console.log('Could not play beep sound'));
        } else if (type === 'complete' && exerciseComplete) {
            exerciseComplete.currentTime = 0;
            exerciseComplete.play().catch(e => console.log('Could not play complete sound'));
        }
    } catch (error) {
        console.log('Audio not available:', error);
    }
}

// ===== HELPER FUNCTION =====
function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
}

// ===== LOCAL STORAGE FUNCTIONS =====
function saveWorkoutPlan(workoutPlan, bodyPart, equipment) {
    console.log("💾 Saving workout plan to localStorage...");
    
    try {
        const workoutPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]");
        const newPlan = {
            id: Date.now(),
            exercises: workoutPlan.map(ex => ({
                name: ex.name,
                difficulty: ex.difficulty,
                type: ex.type,
                bodyPart: ex.bodyPart,
                equipment: ex.equipment,
                image: ex.image
            })),
            filters: { bodyPart, equipment },
            createdAt: new Date().toLocaleString(),
            planType: "generated"
        };
        
        workoutPlans.push(newPlan);
        localStorage.setItem("workoutPlans", JSON.stringify(workoutPlans));
        
        console.log("✅ Workout plan saved successfully:");
        console.log("📄 New plan:", newPlan);
        console.log("📊 Total plans now:", workoutPlans.length);
        
    } catch (error) {
        console.error("❌ Error saving workout plan:", error);
    }
}

// Function to retrieve saved workout plans
function getSavedWorkoutPlans() {
    try {
        return JSON.parse(localStorage.getItem("workoutPlans") || "[]");
    } catch (error) {
        console.error("❌ Error retrieving workout plans:", error);
        return [];
    }
}

// Function to retrieve saved contact submissions
function getSavedContactSubmissions() {
    try {
        return JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
    } catch (error) {
        console.error("❌ Error retrieving contact submissions:", error);
        return [];
    }
}

// ===== DEBUG HELPER FUNCTIONS =====
// Call these functions in browser console to debug
window.debugWorkout = {
    checkStorage: checkWorkoutLocalStorage,
    viewPlans: debugWorkoutPlans,
    clearPlans: function() {
        try {
            localStorage.removeItem("workoutPlans");
            console.log("🗑️ Workout plans cleared");
        } catch (e) {
            console.error("❌ Error clearing workout plans:", e);
        }
    },
    testPlan: function() {
        const testPlan = [{
            name: "Test Push-ups",
            difficulty: "beginner",
            type: "strength",
            image: "test.jpg"
        }];
        saveWorkoutPlan(testPlan, "beginner", "strength");
        console.log("🧪 Test workout plan added");
    },
    viewAllData: function() {
        console.log("🏋️ All Workout Plans:", getSavedWorkoutPlans());
        console.log("📧 All Contact Submissions:", getSavedContactSubmissions());
    }
};

console.log("🔧 Workout debug tools available at window.debugWorkout");
console.log("Usage: debugWorkout.viewPlans(), debugWorkout.clearPlans(), debugWorkout.testPlan(), etc.");
