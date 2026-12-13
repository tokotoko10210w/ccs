// PERSONAL SETTINGS — აქ შეგიძლია შეცვალო სახელი და საკონტაქტო ელფოსტა.
const SETTINGS = {
  displayName: "Thornike",
  email: "hello@example.com"
};

document.title = `Portfolio — ${SETTINGS.displayName}`;
document.getElementById("emailLink").textContent = SETTINGS.email + " ↗";
document.getElementById("emailLink").href = `mailto:${SETTINGS.email}`;
document.getElementById("year").textContent = new Date().getFullYear();

const langToggle = document.getElementById("langToggle");
let language = "ka";
langToggle.addEventListener("click", () => {
  language = language === "ka" ? "en" : "ka";
  document.documentElement.lang = language;
  document.querySelectorAll("[data-ka][data-en]").forEach(el => {
    el.textContent = el.dataset[language];
  });
  langToggle.textContent = language === "ka" ? "EN" : "ქარ";
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
    });
  });
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

const topBtn = document.getElementById("topBtn");
window.addEventListener("scroll", () => topBtn.classList.toggle("show", window.scrollY > 500));
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
