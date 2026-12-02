const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];

$("#year").textContent = new Date().getFullYear();

// Scroll reveal and animated skill bars
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
$$(".reveal, .skill-card").forEach(el => revealObserver.observe(el));

// Scroll progress, active navigation, and back-to-top button
const progress = $("#progressBar");
const backTop = $("#backTop");
function onScroll(){
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  backTop.classList.toggle("show", window.scrollY > 500);
}
window.addEventListener("scroll", onScroll, {passive:true});
onScroll();
backTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

// Mobile navigation
const nav = $("#nav");
$("#menuToggle").addEventListener("click", () => nav.classList.toggle("open"));
$$(".nav a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

// Theme toggle, remembering the visitor's choice
const themeToggle = $("#themeToggle");
const savedTheme = localStorage.getItem("zyvan-theme");
if (savedTheme === "light") document.body.classList.add("light");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  localStorage.setItem("zyvan-theme", document.body.classList.contains("light") ? "light" : "dark");
  $(".theme-icon").textContent = document.body.classList.contains("light") ? "☾" : "☼";
});
$(".theme-icon").textContent = document.body.classList.contains("light") ? "☾" : "☼";

// Subtle cursor-based portrait tilt on pointer devices
const portrait = $(".portrait-frame");
const visual = $(".hero-visual");
if (window.matchMedia("(pointer:fine)").matches) {
  visual.addEventListener("mousemove", e => {
    const r = visual.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width-.5;
    const y = (e.clientY-r.top)/r.height-.5;
    portrait.style.transform = `rotate(${2+x*5}deg) translate(${x*7}px,${y*7}px)`;
  });
  visual.addEventListener("mouseleave", () => portrait.style.transform = "");
}

// Count-up when the stat enters view
const count = $("[data-count]");
if (count) {
  const countObserver = new IntersectionObserver(entries => {
    if(entries[0].isIntersecting){
      const target = Number(count.dataset.count);
      let n = 0;
      const timer = setInterval(() => {
        n++;
        count.textContent = n;
        if(n >= target) clearInterval(timer);
      }, 240);
      countObserver.disconnect();
    }
  }, {threshold:.6});
  countObserver.observe(count);
}
