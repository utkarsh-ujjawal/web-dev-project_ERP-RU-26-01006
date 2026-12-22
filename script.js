// 1. Typing Effect in Hero Section
const roles = [
  "B.Tech CSE (AI & ML) Student",
  "1st Semester @ Rungta International Skills University",
  "Aspiring AI Engineer & Web Developer",
];
const typingText = document.getElementById("typingText");
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    typingText.textContent = currentRole.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentRole.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1400);
      return;
    }
  } else {
    typingText.textContent = currentRole.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeLoop, isDeleting ? 45 : 85);
}
typeLoop();

// 2. Interactive "Say Hello" Button Feature
const helloBtn = document.getElementById("helloBtn");
const greetingBanner = document.getElementById("greetingBanner");
const greetings = [
  "Hello! I'm a 1st semester B.Tech CSE (AI & ML) student at Rungta International Skills University.",
  "Thanks for visiting my portfolio! Feel free to explore my HTML, CSS & JS projects.",
  "Excited to learn AI, Machine Learning & modern web development — let's connect!",
];
let greetIndex = 0;

helloBtn.addEventListener("click", () => {
  greetingBanner.hidden = false;
  greetingBanner.textContent = greetings[greetIndex];
  greetIndex = (greetIndex + 1) % greetings.length;

  // Replay pop animation
  greetingBanner.style.animation = "none";
  void greetingBanner.offsetWidth;
  greetingBanner.style.animation = "popUp 0.35s ease";
});

// 3. Light / Dark Theme Toggle
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", () => {
  const isLight = document.body.classList.toggle("light-theme");
  themeToggle.textContent = isLight ? "☀" : "☾";
});

// 4. Mobile Navigation Menu Toggle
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

// 5. Scroll Reveal Animations (also triggers skill bars!)
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);
revealElements.forEach((el) => revealObserver.observe(el));

// 6. Highlight Active Navigation Link on Scroll
const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navAnchors.forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);
sections.forEach((sec) => sectionObserver.observe(sec));

// 7. Contact Form Interactive Confirmation Message
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  formFeedback.textContent = `Thank you, ${name}! Your message has been received.`;
  contactForm.reset();
});
