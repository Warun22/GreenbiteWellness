// ===== MOBILE MENU TOGGLE =====
document.getElementById("mobile-menu").onclick = () =>function showMsg(msg, color) {
    formMsg.textContent = msg;
    formMsg.style.color = color;
    console.log(`💬 Message displayed: ${msg}`);
}

// ===== DEBUG HELPER FUNCTIONS =====
// Call these functions in browser console to debug
window.debugContactForm = {
    checkStorage: checkLocalStorage,
    viewSubmissions: debugContactSubmissions,
    clearSubmissions: function() {
        try {
            localStorage.removeItem("contactSubmissions");
            console.log("🗑️ Contact submissions cleared");
        } catch (e) {
            console.error("❌ Error clearing submissions:", e);
        }
    },
    testSubmission: function() {
        const testData = {
            name: "Test User",
            email: "test@example.com",
            message: "This is a test submission"
        };
        try {
            const submissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
            submissions.push({...testData, submittedAt: new Date().toLocaleString(), id: Date.now()});
            localStorage.setItem("contactSubmissions", JSON.stringify(submissions));
            console.log("🧪 Test submission added:", testData);
        } catch (e) {
            console.error("❌ Error adding test submission:", e);
        }
    }
};

console.log("🔧 Debug tools available at window.debugContactForm");
console.log("Usage: debugContactForm.viewSubmissions(), debugContactForm.clearSubmissions(), etc.");

// ===== FAQ ACCORDION =====ocument.querySelector(".nav-links").classList.toggle("active");

// ===== DEBUGGING & ERROR CHECKING =====
console.log("🔧 Contact Form Debug: Script loaded successfully");

// Check if localStorage is available
function checkLocalStorage() {
    try {
        const testKey = 'localStorage-test';
        localStorage.setItem(testKey, 'test');
        localStorage.removeItem(testKey);
        console.log("✅ localStorage is available and working");
        return true;
    } catch (e) {
        console.error("❌ localStorage is not available:", e);
        return false;
    }
}

// Debug function to display all contact submissions
function debugContactSubmissions() {
    try {
        const submissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
        console.log("📋 Total contact submissions:", submissions.length);
        console.table(submissions);
        return submissions;
    } catch (e) {
        console.error("❌ Error reading contact submissions:", e);
        return [];
    }
}

// Initialize debugging
checkLocalStorage();
console.log("📊 Current contact submissions:", debugContactSubmissions());

// ===== CONTACT FORM =====
const contactForm = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");

contactForm.onsubmit = function(e) {
    e.preventDefault();
    console.log("🚀 Contact form submitted");
    
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();
    
    console.log("📝 Form data:", { name, email, message: message.substring(0, 50) + "..." });

    if (!name || !email || !message) {
        console.warn("⚠️ Validation failed: Missing required fields");
        showMsg("❌ Please fill in all fields.", "red");
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        console.warn("⚠️ Validation failed: Invalid email format");
        showMsg("❌ Please enter a valid email.", "red");
        return;
    }

    try {
        // Store contact details in localStorage
        const contactSubmissions = JSON.parse(localStorage.getItem("contactSubmissions") || "[]");
        const newSubmission = { 
            name, 
            email, 
            message, 
            submittedAt: new Date().toLocaleString(),
            id: Date.now() // Unique ID for each submission
        };
        
        contactSubmissions.push(newSubmission);
        localStorage.setItem("contactSubmissions", JSON.stringify(contactSubmissions));
        
        console.log("✅ Contact submission saved successfully:");
        console.log("📄 New submission:", newSubmission);
        console.log("📊 Total submissions now:", contactSubmissions.length);
        
        showMsg("✅ Thank you for your feedback! Your message has been saved.", "green");
        contactForm.reset();
        
    } catch (error) {
        console.error("❌ Error saving contact submission:", error);
        showMsg("❌ Error saving your message. Please try again.", "red");
    }
};

function showMsg(msg, color) {
    formMsg.textContent = msg;
    formMsg.style.color = color;
}

// ===== FAQ ACCORDION =====
document.querySelectorAll(".faq-question").forEach(btn => {
    btn.onclick = () => {
        const item = btn.parentElement;
        item.classList.toggle("active");
        btn.querySelector("span").textContent = item.classList.contains("active") ? "-" : "+";
    };
});
