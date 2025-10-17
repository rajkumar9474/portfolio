const cursorInner = document.querySelector(".cursor-inner");
const cursorOuter = document.querySelector(".cursor-outer");

document.addEventListener("mousemove", (e) => {
    gsap.to(cursorInner, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: "power3.out",
    });

    gsap.to(cursorOuter, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.2,
        ease: "power3.out",
    });
});

gsap.to(cursorOuter, {
    repeat: -1,
    yoyo: true,
    boxShadow: "0 0 30px #22d3ee80",
    duration: 1.5,
    ease: "sine.out",
});

// Optional: Grow effect when hovering on clickable elements
const hoverTargets = document.querySelectorAll("a, button, .btn");

hoverTargets.forEach((el) => {
    el.addEventListener("mouseenter", () => {
        gsap.to(cursorOuter, { scale: 1.5, opacity: 1, duration: 0.1 });
        gsap.to(cursorInner, { scale: 0.8, duration: 0.1 });
    });

    el.addEventListener("mouseleave", () => {
        gsap.to(cursorOuter, { scale: 1, opacity: 1, duration: 0.1 });
        gsap.to(cursorInner, { scale: 1, duration: 0.3 });
    });
});

// Add inside logic.js
const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = Array.from({ length: 100 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2,
    dx: (Math.random() - 0.5) * 0.5,
    dy: (Math.random() - 0.5) * 0.5,
}));

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const colors = ["#3b82f6", "#06b6d4", "#8b5cf6"];
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    particles.forEach((p) => {
        p.x += p.dx;
        p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
    });
    requestAnimationFrame(animateParticles);
}
animateParticles();

// ---- Theme handling ----
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const logo_icon = document.getElementById("logo");
const rootEl = document.documentElement;

// Load saved theme from localStorage
const savedTheme = localStorage.getItem("site-theme") || "dark";
setTheme(savedTheme);

themeToggle.addEventListener("click", () => {
    const current = rootEl.classList.contains("light") ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    setTheme(next);
});

function setTheme(mode) {
    if (mode === "light") {
        rootEl.classList.add("light");
        themeIcon.textContent = "🌞";
        // 🔆 Light Mode: Use the default/light logo
        if (logo_icon) {
            logo_icon.src = "logo2.png"; // Assuming "logo1.png" is your light theme logo
        }
    } else {
        rootEl.classList.remove("light");
        themeIcon.textContent = "🌙";
        // 🌑 Dark Mode: Use the alternate/dark logo
        if (logo_icon) {
            // FIX APPLIED HERE: Use .src instead of .style.src
            logo_icon.src = "logo1.png";
        }
    }
    localStorage.setItem("site-theme", mode);
}

// ---- Loading animation (GSAP) ----
const loadingOverlay = document.getElementById("loadingOverlay");
gsap.set("#atomLogo", { transformOrigin: "50% 50%" });

const loadingTL = gsap.timeline({
    onComplete: finishLoading,
});
// loadingTL.to('#atomLogo', { rotation: 360, duration: 1.2, ease: "power2.inOut", repeat: 1 })
//     .to('#atomLogo', { scale: 1.08, duration: .6, yoyo: true, repeat: 1 }, "-=0.6")
//     .to('#loadingOverlay', { autoAlpha: 0, duration: .6, delay: .4 });

// fallback in case assets take longer
setTimeout(() => {
    if (loadingOverlay && loadingOverlay.style.opacity !== "0") {
        gsap.to("#loadingOverlay", { autoAlpha: 0, duration: 0.6 });
    }
}, 4000);

function finishLoading() {
    if (loadingOverlay) loadingOverlay.style.display = "none";
    runEntryAnimations();
    registerScrollAnimations();
}

// ---- Entry animations (header + hero) ----
function runEntryAnimations() {
    const tl = gsap.timeline();
    tl.from(".site-header", {
        y: -40,
        autoAlpha: 0,
        duration: 0.6,
        ease: "power2.out",
    });
    tl.from(
        ".hero-section .display-5",
        { x: -40, autoAlpha: 0, duration: 0.6 },
        "-=.2"
    );
    tl.from(
        ".hero-section .lead",
        { x: -20, autoAlpha: 0, duration: 0.5 },
        "-=.35"
    );
    tl.from(
        ".portrait-frame",
        { x: 40, autoAlpha: 0, duration: 0.6, ease: "power2.out" },
        "-=.5"
    );
    tl.from(
        ".social-links .btn",
        { y: 10, autoAlpha: 0, stagger: 0.08, duration: 0.4 },
        "-=.3"
    );
    tl.from(
        ".navbar-nav .nav-link",
        { y: -6, autoAlpha: 0, stagger: 0.06, duration: 0.25 },
        "-=.8"
    );
}

// ---- Scroll animations (GSAP ScrollTrigger) ----
function registerScrollAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Research cards
    gsap.utils.toArray(".card-glass").forEach((card) => {
        gsap.from(card, {
            autoAlpha: 0,
            y: 30,
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none none",
            },
        });
    });

    // Publications
    gsap.from(".publications-list .pub-item", {
        autoAlpha: 0,
        x: -20,
        duration: 0.6,
        stagger: 0.12,
        scrollTrigger: { trigger: ".publications-list", start: "top 85%" },
    });

    // Skills timeline blocks
    gsap.utils.toArray(".skill-block").forEach((el, idx) => {
        gsap.from(el, {
            autoAlpha: 0,
            x: -30,
            duration: 0.6,
            ease: "back.out(0.6)",
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
                toggleActions: "play none none reverse",
            },
        });
    });

    // Contact section form
    gsap.from("#contactForm", {
        autoAlpha: 0,
        y: 24,
        duration: 0.7,
        scrollTrigger: { trigger: "#contact", start: "top 85%" },
    });
}

// ---- Simple contact form validation ----
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("emailInput");
const messageInput = document.getElementById("messageInput");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    // reset validation UI
    emailInput.classList.remove("is-invalid");
    messageInput.classList.remove("is-invalid");

    const email = emailInput.value.trim();
    const message = messageInput.value.trim();
    let valid = true;

    if (!isValidEmail(email)) {
        emailInput.classList.add("is-invalid");
        valid = false;
    }
    if (message.length < 3) {
        messageInput.classList.add("is-invalid");
        valid = false;
    }

    if (!valid) return;

    // demo behavior: show a success message
    const sendBtn = document.getElementById("sendBtn");
    sendBtn.disabled = true;
    sendBtn.innerText = "Sending...";

    // Simulate sending
    setTimeout(() => {
        alert(
            "Message sent successfully! Thank you — Apurba or the team will reply soon."
        );
        contactForm.reset();
        sendBtn.disabled = false;
        sendBtn.innerText = "Send Message";
    }, 900);
});

function isValidEmail(email) {
    // simple but practical regex — adequate for client-side validation
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    return re.test(email);
}

// ---- Smooth scroll for nav links ----
document.querySelectorAll('a.nav-link[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute("href"));
        if (target) {
            const top = target.getBoundingClientRect().top + window.pageYOffset - 90;
            window.scrollTo({ top, behavior: "smooth" });
            // close navbar on mobile
            const bsCollapse = document.querySelector(".navbar-collapse");
            if (bsCollapse && bsCollapse.classList.contains("show")) {
                new bootstrap.Collapse(bsCollapse).hide();
            }
        }
    });
});

// ---- Optional: prefetch or show basic content right away if no image found ----
window.addEventListener("load", () => {
    // If CSS has loaded and there was no overlay finish, call finishLoading anyway
    if (loadingOverlay && getComputedStyle(loadingOverlay).display !== "none") {
        // allow gsap timeline to do its fade; if already hidden, skip
        // finishLoading will be called by timeline end; keep safety net
        setTimeout(() => {
            if (loadingOverlay) {
                try {
                    loadingOverlay.style.display = "none";
                } catch (e) { }
            }
        }, 3000);
    }
});
