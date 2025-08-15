window.addEventListener('DOMContentLoaded', () => {
  lucide.createIcons();
});

const header = document.querySelector('header');
const mobileMenu = document.getElementById('mobileMenu');
const menuBtn = document.getElementById('menuBtn');

const toggleHeader = () => {
  if (window.scrollY > 10) header.classList.add('nav-scrolled');
  else header.classList.remove('nav-scrolled');
};
toggleHeader();
window.addEventListener('scroll', toggleHeader);

menuBtn?.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

document.querySelectorAll('#mobileMenu a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// transition effect
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('in');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Gallery lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

document.querySelectorAll('.gallery-img').forEach(img => {
  img.addEventListener('click', () => {
    lightboxImg.src = img.dataset.full;
    lightbox.style.display = 'flex';
  });
});

// Close lightbox on click
lightbox.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

// footer year
document.getElementById('year').textContent = new Date().getFullYear();
