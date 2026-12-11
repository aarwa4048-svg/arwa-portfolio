// ==========================================
// PART 0: SETTINGS (edit this part)
// ==========================================
// Leave a link empty ("") and its icon stays hidden. Fill it when you have the real link.
const CONFIG = {
  email: "aarwa4048@gmail.com",
  github: "",    // e.g. "https://github.com/your-username"
  linkedin: ""   // e.g. "https://www.linkedin.com/in/your-name"
};

// ==========================================
// PART 1: DATA + RENDER CARDS
// ==========================================
const skillsData = [
  { icon: "bi-filetype-html", title: "HTML5", desc: "Semantic, clean and well-structured HTML for all websites.", percent: 95 },
  { icon: "bi-filetype-css", title: "CSS3", desc: "Modern layouts, animations, Flexbox and Grid.", percent: 90 },
  { icon: "bi-bootstrap-fill", title: "Bootstrap 5", desc: "Fast responsive design with Bootstrap components.", percent: 92 },
  { icon: "bi-filetype-js", title: "JavaScript", desc: "Dynamic interaction, DOM, filtering, validation and LocalStorage.", percent: 85 },
  { icon: "bi-phone", title: "Responsive Design", desc: "Perfect experience on mobile, tablet and desktop.", percent: 93 },
  { icon: "bi-palette", title: "UI Design", desc: "Choosing colors, fonts and layouts that look premium.", percent: 80 }
];

const servicesData = [
  { icon: "bi-code-slash", title: "Website Development", desc: "Complete modern websites from idea to launch.",
    points: ["Clean & organized code", "Fast loading", "SEO friendly structure"] },
  { icon: "bi-layout-text-window-reverse", title: "Landing Page Design", desc: "High-converting landing pages for your business or product.",
    points: ["Eye-catching hero section", "Clear call to action", "Responsive on all devices"] },
  { icon: "bi-phone-fill", title: "Responsive Website Design", desc: "Your website will look perfect everywhere.",
    points: ["Mobile first approach", "Tablet & desktop support", "Tested on all screens"] },
  { icon: "bi-braces", title: "Frontend Development", desc: "Interactive websites with real JavaScript functionality.",
    points: ["Dynamic cards & filtering", "Form validation", "Smooth animations"] },
  { icon: "bi-gear-fill", title: "Website Customization", desc: "Improve or redesign your existing website.",
    points: ["Fix layout issues", "Add new sections", "Improve speed & design"] }
];

// link: "" means the project is not online yet (shows "Coming soon").
// When a project is published, put its real URL in link.
const projectsData = [
  { title: "Luxor Guide - Discover Luxor", category: "tourism", badge: "Tourism Website",
    desc: "A tourism platform to discover Luxor temples, Valley of the Kings and local experiences in Egypt.",
    image: "https://images.unsplash.com/photo-1539768942893-daf53e448371?w=800&q=80",
    tags: ["HTML", "CSS", "Bootstrap", "JS"], link: "" },
  { title: "Crafted - Handmade Store", category: "ecommerce", badge: "E-Commerce",
    desc: "A warm online store for handmade products with cart, favorites, search and filtering.",
    image: "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=800&q=80",
    tags: ["HTML", "CSS", "Bootstrap", "JS"], link: "" },
  { title: "Hola España - Discover Spain", category: "tourism", badge: "Tourism Website",
    desc: "A vibrant tourism website to explore Barcelona, Madrid, Seville and Mallorca beaches.",
    image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800&q=80",
    tags: ["HTML", "CSS", "Bootstrap", "JS"], link: "" }
];

// ===== Skills =====
function renderSkills() {
  const container = document.getElementById("skillsContainer");
  if (!container) return;
  container.innerHTML = skillsData.map(skill => `
    <div class="col-md-6 col-lg-4">
      <div class="skill-card">
        <div class="skill-icon"><i class="bi ${skill.icon}"></i></div>
        <div class="d-flex justify-content-between align-items-center">
          <h5>${skill.title}</h5>
          <span class="skill-percent">${skill.percent}%</span>
        </div>
        <p class="mt-2">${skill.desc}</p>
        <div class="progress mt-3">
          <div class="progress-bar" style="width:${skill.percent}%"></div>
        </div>
      </div>
    </div>
  `).join("");
}

// ===== Services =====
function renderServices() {
  const container = document.getElementById("servicesContainer");
  if (!container) return;
  container.innerHTML = servicesData.map(service => `
    <div class="col-md-6 col-lg-4">
      <div class="service-card">
        <div class="service-icon"><i class="bi ${service.icon}"></i></div>
        <h5>${service.title}</h5>
        <p class="mt-2">${service.desc}</p>
        <ul class="mt-3">
          ${service.points.map(p => `<li><i class="bi bi-check-circle-fill"></i>${p}</li>`).join("")}
        </ul>
      </div>
    </div>
  `).join("");
}

// ===== Projects + Filtering =====
function renderProjects(filter = "all") {
  const container = document.getElementById("projectsContainer");
  if (!container) return;
  const filtered = filter === "all" ? projectsData : projectsData.filter(p => p.category === filter);
  container.innerHTML = filtered.map(project => `
    <div class="col-md-6 col-lg-4">
      <article class="project-card">
        <div class="project-img">
          <img src="${project.image}" alt="${project.title}" loading="lazy" onerror="this.style.display='none'">
          <span class="project-badge">${project.badge}</span>
        </div>
        <div class="project-body">
          <h5>${project.title}</h5>
          <p>${project.desc}</p>
          <div class="project-tags mt-3">
            ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
          </div>
          ${project.link
            ? `<a href="${project.link}" target="_blank" rel="noopener" class="btn btn-outline-custom w-100 mt-4">View Project <i class="bi bi-arrow-up-right"></i></a>`
            : `<span class="btn btn-outline-custom w-100 mt-4 coming-soon">Coming soon</span>`}
        </div>
      </article>
    </div>
  `).join("");
}

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderProjects(btn.dataset.filter);
  });
});

// ===== Social links (shown only when filled in CONFIG) =====
function setupLinks() {
  const show = (id, href) => {
    const el = document.getElementById(id);
    if (el && href) { el.hidden = false; (el.tagName === "A" ? el : el.querySelector("a")).href = href; }
  };
  show("heroGithub", CONFIG.github);
  show("heroLinkedin", CONFIG.linkedin);
  show("heroEmail", CONFIG.email && "mailto:" + CONFIG.email);
  show("contactGithub", CONFIG.github);
  show("contactLinkedin", CONFIG.linkedin);
}

// ==========================================
// PART 2: ANIMATIONS + THEME + COUNTERS
// ==========================================

// ===== Typing Animation =====
const typingWords = ["Frontend Developer", "Web Designer", "Responsive Designer", "Freelancer"];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typedElement = document.getElementById("typedText");

function typeEffect() {
  if (!typedElement) return;
  const currentWord = typingWords[wordIndex];
  charIndex += isDeleting ? -1 : 1;
  typedElement.textContent = currentWord.substring(0, charIndex);
  let speed = isDeleting ? 50 : 100;
  if (!isDeleting && charIndex === currentWord.length) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    speed = 400;
  }
  setTimeout(typeEffect, speed);
}

// ===== Dark / Light Mode + LocalStorage =====
const themeBtn = document.getElementById("themeToggle");

function setTheme(isLight) {
  document.body.classList.toggle("light-mode", isLight);
  document.documentElement.setAttribute("data-bs-theme", isLight ? "light" : "dark");
  themeBtn.innerHTML = isLight ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-stars-fill"></i>';
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("arwa-theme"); } catch (e) { /* storage blocked */ }
setTheme(savedTheme === "light");

themeBtn.addEventListener("click", () => {
  const isLight = !document.body.classList.contains("light-mode");
  setTheme(isLight);
  try { localStorage.setItem("arwa-theme", isLight ? "light" : "dark"); } catch (e) { /* ignore */ }
});

// ===== Animated Counters =====
function animateCounters() {
  document.querySelectorAll(".counter").forEach(counter => {
    const target = +counter.dataset.target;
    let current = 0;
    const timer = setInterval(() => {
      current++;
      counter.textContent = current;
      if (current >= target) clearInterval(timer);
    }, 250);
  });
}

// ===== Scroll Reveal =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// ==========================================
// PART 3: NAVBAR + FORM + START
// ==========================================

// ===== Active Navbar + Back To Top =====
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) current = section.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
  backToTopBtn.classList.toggle("show", window.scrollY > 500);
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===== Form Validation =====
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput");
  const email = document.getElementById("emailInput");
  const subject = document.getElementById("subjectInput");
  const message = document.getElementById("messageInput");
  let isValid = true;

  document.querySelectorAll(".error-msg").forEach(el => el.textContent = "");

  if (name.value.trim().length < 3) {
    document.getElementById("nameError").textContent = "Please enter your name (min 3 letters)";
    isValid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
    document.getElementById("emailError").textContent = "Please enter a valid email";
    isValid = false;
  }
  if (subject.value.trim().length < 3) {
    document.getElementById("subjectError").textContent = "Please enter the subject";
    isValid = false;
  }
  if (message.value.trim().length < 10) {
    document.getElementById("messageError").textContent = "Message must be at least 10 characters";
    isValid = false;
  }

  if (isValid) {
    // No backend: this opens the visitor's email app with the message filled in.
    const body = "From: " + name.value.trim() + " (" + email.value.trim() + ")\n\n" + message.value.trim();
    const success = document.getElementById("formSuccess");
    success.classList.remove("d-none");
    window.location.href = "mailto:" + CONFIG.email +
      "?subject=" + encodeURIComponent(subject.value.trim()) +
      "&body=" + encodeURIComponent(body);
    contactForm.reset();
    setTimeout(() => success.classList.add("d-none"), 5000);
  }
});

// ===== Close Mobile Menu =====
document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
  link.addEventListener("click", () => {
    const menu = document.getElementById("navbarNav");
    if (menu.classList.contains("show")) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// ===== START EVERYTHING =====
renderSkills();
renderServices();
renderProjects();
setupLinks();
animateCounters();
typeEffect();
