// 1. Typing animation for Hero role
const typedEl = document.getElementById("typedText");
const roles = [
    "Python Programmer",
    "AI & ML Enthusiast",
    "Web Developer",
    "Creative Problem Solver"
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
    const current = roles[roleIndex];
    if (!isDeleting) {
        charIndex++;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
            isDeleting = true;
            setTimeout(typeLoop, 1600);
            return;
        }
    } else {
        charIndex--;
        typedEl.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }
    }
    setTimeout(typeLoop, isDeleting ? 48 : 88);
}
typeLoop();

// 2. "Say Hello" interactive greeting button
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const greetings = [
    "Hey there! Thanks for visiting my portfolio. Explore my projects and feel free to connect on GitHub or LinkedIn!",
    "Welcome! I love building games with Python, exploring AI/ML, and crafting clean websites.",
    "Hello! Reach out anytime at shubham7091418555@gmail.com or +91 7091418555."
];
let greetingIndex = 0;

welcomeBtn.addEventListener("click", () => {
    welcomeMessage.textContent = greetings[greetingIndex];
    welcomeMessage.hidden = false;
    greetingIndex = (greetingIndex + 1) % greetings.length;
});

// 3. Dark / Light theme toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
    const isLight = document.body.classList.toggle("light-theme");
    themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
});

// 4. Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// 5. Scroll reveal + skill progress bar animation
const revealSections = document.querySelectorAll(".reveal");
const progressBars = document.querySelectorAll(".progress-fill");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                if (entry.target.id === "skills") {
                    progressBars.forEach((bar) => {
                        bar.style.width = bar.dataset.width;
                    });
                }
            }
        });
    },
    { threshold: 0.14 }
);

revealSections.forEach((sec) => observer.observe(sec));

// 6. Active navigation highlight on scroll
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

function updateActiveNav() {
    let currentId = "home";
    const pos = window.scrollY + 130;
    sections.forEach((sec) => {
        if (pos >= sec.offsetTop) {
            currentId = sec.id;
        }
    });
    navAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
    });
}
window.addEventListener("scroll", updateActiveNav, { passive: true });
updateActiveNav();

// 7. Copy email button
const copyEmailBtn = document.getElementById("copyEmailBtn");
copyEmailBtn.addEventListener("click", async () => {
    const email = "shubham7091418555@gmail.com";
    try {
        await navigator.clipboard.writeText(email);
        copyEmailBtn.textContent = "Copied!";
    } catch {
        copyEmailBtn.textContent = email;
    }
    setTimeout(() => {
        copyEmailBtn.textContent = "Copy Email";
    }, 2000);
});

// 8. Project details modal
const projectModal = document.getElementById("projectModal");
const openProjectModal = document.getElementById("openProjectModal");
const closeProjectModal = document.getElementById("closeProjectModal");
const modalDoneBtn = document.getElementById("modalDoneBtn");

function hideModal() {
    projectModal.hidden = true;
}

openProjectModal.addEventListener("click", () => {
    projectModal.hidden = false;
});
closeProjectModal.addEventListener("click", hideModal);
modalDoneBtn.addEventListener("click", hideModal);
projectModal.addEventListener("click", (e) => {
    if (e.target === projectModal) hideModal();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !projectModal.hidden) hideModal();
});

// 9. Quick message form confirmation
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const sender = document.getElementById("senderName").value.trim();
    formFeedback.textContent = `Thank you, ${sender}! Your message preview has been recorded. Feel free to email me directly for a quick reply.`;
    contactForm.reset();
});
