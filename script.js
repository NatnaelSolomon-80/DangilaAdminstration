// Dangila City Government - script.js
// Navbar toggle for mobile
const navbarToggle = document.getElementById('navbar-toggle');
const navbarLinks = document.getElementById('navbar-links');
navbarToggle.addEventListener('click', () => {
  navbarLinks.classList.toggle('open');
});
// Close navbar on link click (mobile)
document.querySelectorAll('.navbar-links a').forEach(link => {
  link.addEventListener('click', () => {
    navbarLinks.classList.remove('open');
  });
});
// Smooth scroll and active link highlight
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar-links a');
function onScroll() {
  let scrollPos = window.scrollY + 120;
  sections.forEach((section, idx) => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(link => link.classList.remove('active'));
      navLinks[idx].classList.add('active');
    }
  });
}
window.addEventListener('scroll', onScroll);
// Section fade-in/slide-in on scroll
function revealSections() {
  const trigger = window.innerHeight * 0.85;
  sections.forEach(section => {
    const top = section.getBoundingClientRect().top;
    if (top < trigger) {
      section.classList.add('visible');
    }
  });
  // News/Event cards animation
  document.querySelectorAll('.news-card').forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.92) {
      card.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealSections);
window.addEventListener('DOMContentLoaded', revealSections);
// 311 Portal form
document.getElementById('portalForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('portalSuccess').style.display = 'block';
  setTimeout(() => {
    document.getElementById('portalSuccess').style.display = 'none';
    this.reset();
  }, 2500);
});
// Contact form
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  document.getElementById('contactSuccess').style.display = 'block';
  setTimeout(() => {
    document.getElementById('contactSuccess').style.display = 'none';
    this.reset();
  }, 2500);
});
// Animated counters
function animateCounters() {
  document.querySelectorAll('.counter .count').forEach(counter => {
    const target = +counter.getAttribute('data-count');
    let count = 0;
    const duration = 1200;
    const step = Math.ceil(target / (duration / 16));
    function update() {
      count += step;
      if (count > target) count = target;
      counter.textContent = count.toLocaleString();
      if (count < target) {
        requestAnimationFrame(update);
      }
    }
    update();
  });
}
let countersAnimated = false;
window.addEventListener('scroll', () => {
  if (!countersAnimated) {
    const aboutSection = document.getElementById('about');
    const top = aboutSection.getBoundingClientRect().top;
    if (top < window.innerHeight * 0.85) {
      animateCounters();
      countersAnimated = true;
    }
  }
});
// Initial highlight for Home
onScroll();

// Light/Dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
const themeIcon = themeToggle.querySelector('i');
function setTheme(dark) {
  if (dark) {
    htmlEl.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
    themeToggle.title = 'Switch to light mode';
  } else {
    htmlEl.classList.remove('dark-mode');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
    themeToggle.title = 'Switch to dark mode';
  }
}
// Load theme from localStorage
let darkMode = localStorage.getItem('dangila-theme') === 'dark';
setTheme(darkMode);
themeToggle.addEventListener('click', () => {
  darkMode = !darkMode;
  setTheme(darkMode);
  localStorage.setItem('dangila-theme', darkMode ? 'dark' : 'light');
});
