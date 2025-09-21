// rotation
const heroHeading = document.getElementById('hero-heading');
const heroMessages = [
    "Healthy Living Starts Here",
    "Fuel Your Body, Feed Your Soul",
    "One Step Closer to a Better You",
    "Eat Fresh. Move More. Stress Less."
];
let msgIdx = 0;
setInterval(() => {
    heroHeading.classList.add('fade-out');
    setTimeout(() => {
        msgIdx = (msgIdx + 1) % heroMessages.length;
        heroHeading.textContent = heroMessages[msgIdx];
        heroHeading.classList.remove('fade-out');
    }, 500);
}, 3000);

// daily health tip
const tips = [
    "Drink at least 2 liters of water every day.",
    "Take a 10-minute walk after meals to boost digestion.",
    "Add more green veggies to your plate.",
    "Stretch for 5 minutes every morning.",
    "Avoid skipping breakfast to maintain energy levels.",
    "Get at least 7-8 hours of sleep daily.",
    "Reduce processed sugar for better skin health.",
    "Practice mindful eating — eat slowly and without distractions."
];
document.getElementById('daily-tip').textContent = tips[new Date().getDate() % tips.length];

// MOBILE MENU TOGGLE
document.getElementById('mobile-menu').onclick = () =>
    document.querySelector('.nav-links').classList.toggle('active');

// NEWSLETTER FORM
const newsletterForm = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email');
const msg = document.getElementById('newsletter-msg');

newsletterForm.onsubmit = function(e) {
    e.preventDefault();
    const email = emailInput.value.trim();
    let subscribers = JSON.parse(localStorage.getItem('subscribers') || "[]");
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        if (!subscribers.includes(email)) {
            subscribers.push(email);
            localStorage.setItem('subscribers', JSON.stringify(subscribers));
            msg.textContent = "✅ Thank you for subscribing!";
        } else {
            msg.textContent = "⚠️ You are already subscribed.";
        }
        emailInput.value = "";
    } else {
        msg.textContent = "❌ Please enter a valid email.";
    }
    msg.style.color = "#fff";
};

// ANIMATION SUPPORT
document.head.insertAdjacentHTML("beforeend", `
<style>
.fade-out { opacity: 0; transition: opacity 0.5s ease; }
#hero-heading { transition: opacity 0.5s ease; }
</style>
`);
