// ===== MOBILE MENU TOGGLE =====
document.getElementById("mobile-menu").onclick = () =>
    document.querySelector(".nav-links").classList.toggle("active");

// ===== DEBUGGING & ERROR CHECKING =====
console.log("🧮 Calculator Debug: Script loaded successfully");

// Check if localStorage is available
function checkCalculatorLocalStorage() {
    try {
        const testKey = 'calculator-localStorage-test';
        localStorage.setItem(testKey, 'test');
        localStorage.removeItem(testKey);
        console.log("✅ Calculator localStorage is available and working");
        return true;
    } catch (e) {
        console.error("❌ Calculator localStorage is not available:", e);
        return false;
    }
}

// Debug function to display all calculations
function debugCalculations() {
    try {
        const calculations = JSON.parse(localStorage.getItem("calculatorResults") || "[]");
        console.log("🧮 Total calculations performed:", calculations.length);
        console.table(calculations);
        return calculations;
    } catch (e) {
        console.error("❌ Error reading calculator results:", e);
        return [];
    }
}

// Initialize debugging
checkCalculatorLocalStorage();
console.log("📊 Previous calculations:", debugCalculations());

// ===== DOM ELEMENTS =====
const form = document.getElementById("calcForm");
const resultsSection = document.getElementById("results");
const bmrValue = document.getElementById("bmrValue");
const tdeeValue = document.getElementById("tdeeValue");
const proteinBar = document.getElementById("proteinBar");
const carbsBar = document.getElementById("carbsBar");
const fatsBar = document.getElementById("fatsBar");
const proteinValue = document.getElementById("proteinValue");
const carbsValue = document.getElementById("carbsValue");
const fatsValue = document.getElementById("fatsValue");

// ===== CALCULATION & DISPLAY =====
form.onsubmit = function (e) {
    e.preventDefault();
    console.log("🚀 Calculator form submitted");
    
    const age = +form.age.value;
    const gender = form.gender.value;
    const height = +form.height.value;
    const weight = +form.weight.value;
    const activity = +form.activity.value;
    
    console.log("📝 Input data:", { age, gender, height, weight, activity });

    if (!age || !gender || !height || !weight || !activity) {
        console.warn("⚠️ Validation failed: Missing required fields");
        alert("Please fill in all fields.");
        return;
    }

    try {
        // ===== BMR CALCULATION (Mifflin-St Jeor Equation) =====
        let bmr;
        if (gender === "male") {
            // For males: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age (years) + 5
            bmr = 10 * weight + 6.25 * height - 5 * age + 5;
            console.log("🔢 Male BMR calculation: 10×" + weight + " + 6.25×" + height + " - 5×" + age + " + 5 = " + bmr);
        } else {
            // For females: BMR = 10 × weight (kg) + 6.25 × height (cm) − 5 × age (years) − 161
            bmr = 10 * weight + 6.25 * height - 5 * age - 161;
            console.log("🔢 Female BMR calculation: 10×" + weight + " + 6.25×" + height + " - 5×" + age + " - 161 = " + bmr);
        }

        // ===== TDEE CALCULATION =====
        // TDEE = BMR × Activity Factor
        const tdee = bmr * activity;
        console.log("🔢 TDEE calculation: " + bmr + " × " + activity + " = " + tdee);

        // ===== MACRONUTRIENT BREAKDOWN =====
        // Using the specified ratios: 50% Carbs, 20% Protein, 30% Fat
        
        // Carbs (g) = (TDEE × 0.50) ÷ 4 (4 kcal per gram)
        const carbsGrams = (tdee * 0.50) / 4;
        const carbsCalories = tdee * 0.50;
        
        // Protein (g) = (TDEE × 0.20) ÷ 4 (4 kcal per gram)  
        const proteinGrams = (tdee * 0.20) / 4;
        const proteinCalories = tdee * 0.20;
        
        // Fat (g) = (TDEE × 0.30) ÷ 9 (9 kcal per gram)
        const fatGrams = (tdee * 0.30) / 9;
        const fatCalories = tdee * 0.30;

        console.log("🥗 Macro calculations:");
        console.log("  Carbs: " + tdee + " × 0.50 ÷ 4 = " + carbsGrams + "g (" + carbsCalories + " kcal)");
        console.log("  Protein: " + tdee + " × 0.20 ÷ 4 = " + proteinGrams + "g (" + proteinCalories + " kcal)");
        console.log("  Fat: " + tdee + " × 0.30 ÷ 9 = " + fatGrams + "g (" + fatCalories + " kcal)");

        // ===== DISPLAY RESULTS =====
        resultsSection.style.display = "block";
        
        // Animate numbers
        animateNumber(bmrValue, Math.round(bmr));
        animateNumber(tdeeValue, Math.round(tdee));

        // Animate progress bars (showing percentage of total calories)
        animateBar(carbsBar, 50);    // 50% carbs
        animateBar(proteinBar, 20);  // 20% protein  
        animateBar(fatsBar, 30);     // 30% fat

        // Display macro values with both grams and calories
        proteinValue.textContent = `${Math.round(proteinGrams)}g (${Math.round(proteinCalories)} kcal)`;
        carbsValue.textContent = `${Math.round(carbsGrams)}g (${Math.round(carbsCalories)} kcal)`;
        fatsValue.textContent = `${Math.round(fatGrams)}g (${Math.round(fatCalories)} kcal)`;

        // ===== SAVE TO LOCALSTORAGE =====
        const calculationResult = {
            id: Date.now(),
            inputs: { age, gender, height, weight, activity },
            results: {
                bmr: Math.round(bmr),
                tdee: Math.round(tdee),
                macros: {
                    protein: { grams: Math.round(proteinGrams), calories: Math.round(proteinCalories) },
                    carbs: { grams: Math.round(carbsGrams), calories: Math.round(carbsCalories) },
                    fat: { grams: Math.round(fatGrams), calories: Math.round(fatCalories) }
                }
            },
            calculatedAt: new Date().toLocaleString()
        };

        const calculations = JSON.parse(localStorage.getItem("calculatorResults") || "[]");
        calculations.push(calculationResult);
        localStorage.setItem("calculatorResults", JSON.stringify(calculations));
        
        console.log("✅ Calculation saved successfully:");
        console.log("📄 New calculation:", calculationResult);
        console.log("📊 Total calculations now:", calculations.length);

    } catch (error) {
        console.error("❌ Error during calculation:", error);
        alert("An error occurred during calculation. Please try again.");
    }
};

// ===== ANIMATION FUNCTIONS =====
function animateNumber(el, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.round(current);
    }, 20);
}

function animateBar(el, percent) {
    el.style.width = "0%";
    el.style.transition = "width 1.5s ease-in-out";
    setTimeout(() => { 
        el.style.width = percent + "%"; 
    }, 100);
}

// ===== DEBUG HELPER FUNCTIONS =====
// Call these functions in browser console to debug
window.debugCalculator = {
    checkStorage: checkCalculatorLocalStorage,
    viewCalculations: debugCalculations,
    clearCalculations: function() {
        try {
            localStorage.removeItem("calculatorResults");
            console.log("🗑️ Calculator results cleared");
        } catch (e) {
            console.error("❌ Error clearing calculations:", e);
        }
    },
    testCalculation: function() {
        const testData = {
            age: 25,
            gender: "male", 
            height: 175,
            weight: 70,
            activity: 1.55
        };
        console.log("🧪 Test calculation with data:", testData);
        
        // Simulate BMR calculation
        const bmr = 10 * testData.weight + 6.25 * testData.height - 5 * testData.age + 5;
        const tdee = bmr * testData.activity;
        
        console.log("🧪 Test BMR:", Math.round(bmr));
        console.log("🧪 Test TDEE:", Math.round(tdee));
        console.log("🧪 Test Carbs:", Math.round((tdee * 0.50) / 4) + "g");
        console.log("🧪 Test Protein:", Math.round((tdee * 0.20) / 4) + "g");  
        console.log("🧪 Test Fat:", Math.round((tdee * 0.30) / 9) + "g");
    },
    getActivityLevels: function() {
        console.log("📋 Activity Level Reference:");
        console.log("1.2 - Sedentary (little or no exercise)");
        console.log("1.375 - Lightly active (light exercise/sports 1-3 days/week)");
        console.log("1.55 - Moderately active (moderate exercise 3-5 days/week)");
        console.log("1.725 - Very active (hard exercise 6-7 days/week)");
        console.log("1.9 - Super active (very hard exercise & physical job)");
    }
};

console.log("🔧 Calculator debug tools available at window.debugCalculator");
console.log("Usage: debugCalculator.viewCalculations(), debugCalculator.testCalculation(), etc.");