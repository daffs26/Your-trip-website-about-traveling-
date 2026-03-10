/* ═══════════════════════════════════════════
   YOUR TRIP — script.js
═══════════════════════════════════════════ */

// ── Hero Slideshow Data ──────────────────
const slides = [
  {
    bg:       'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1600&q=80',
    location: 'Bali, Indonesia',
    title:    'INDONESIA',
    next:     'Thailand',
    card1Img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400&q=80',
    card1Title: 'Buddha Temple, Thailand',
    card1Loc:   'Chiang Mai',
    card2Img: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=300&q=80',
    card2Title: 'Broken Beach, Bali',
    card2Loc:   'Nusa Penida',
  },
  {
    bg:       'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=1600&q=80',
    location: 'Tokyo, Jepang',
    title:    'JEPANG',
    next:     'Swiss',
    card1Img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&q=80',
    card1Title: 'Shibuya Crossing',
    card1Loc:   'Tokyo',
    card2Img: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=300&q=80',
    card2Title: 'Mount Fuji',
    card2Loc:   'Shizuoka',
  },
  {
    bg:       'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80',
    location: 'Interlaken, Swiss',
    title:    'SWISS',
    next:     'Maladewa',
    card1Img: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&q=80',
    card1Title: 'Swiss Alps',
    card1Loc:   'Interlaken',
    card2Img: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=300&q=80',
    card2Title: 'Lake Geneva',
    card2Loc:   'Montreux',
  },
  {
    bg:       'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=1600&q=80',
    location: 'Malé, Maladewa',
    title:    'MALADEWA',
    next:     'Bali',
    card1Img: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=400&q=80',
    card1Title: 'Overwater Bungalow',
    card1Loc:   'North Malé Atoll',
    card2Img: 'https://images.unsplash.com/photo-1540202404-a2f29cf7de9e?w=300&q=80',
    card2Title: 'Crystal Lagoon',
    card2Loc:   'South Malé',
  },
];

let currentSlide = 0;
let autoSlideTimer = null;

// ── DOM Elements ─────────────────────────
const heroBg        = document.getElementById('heroBg');
const heroLocation  = document.getElementById('heroLocation');
const heroTitle     = document.getElementById('heroTitle');
const heroNextLabel = document.getElementById('heroNextLabel');
const heroCount     = document.getElementById('heroCount');
const heroCard1Img  = document.getElementById('heroCard1Img');
const heroCard1Title= document.getElementById('heroCard1Title');
const heroCard1Loc  = document.getElementById('heroCard1Loc');
const heroCard2Img  = document.getElementById('heroCard2Img');
const heroCard2Title= document.getElementById('heroCard2Title');
const heroCard2Loc  = document.getElementById('heroCard2Loc');
const indicators    = document.querySelectorAll('.indicator');
const prevBtn       = document.getElementById('heroPrev');
const nextBtn       = document.getElementById('heroNext');

// ── Apply Slide ───────────────────────────
function applySlide(index, direction = 'next') {
  const s = slides[index];

  // Fade hero bg
  heroBg.style.opacity = '0';
  setTimeout(() => {
    heroBg.style.backgroundImage = `url('${s.bg}')`;
    heroBg.style.opacity = '1';
  }, 300);

  // Update text
  heroLocation.textContent  = s.location;
  heroTitle.textContent     = s.title;
  heroNextLabel.textContent = s.next;
  heroCount.textContent     = String(index + 1).padStart(2, '0');

  // Update cards
  heroCard1Img.src          = s.card1Img;
  heroCard1Title.textContent= s.card1Title;
  heroCard1Loc.textContent  = s.card1Loc;
  heroCard2Img.src          = s.card2Img;
  heroCard2Title.textContent= s.card2Title;
  heroCard2Loc.textContent  = s.card2Loc;

  // Update indicators
  indicators.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
}

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  applySlide(currentSlide);
  resetAutoSlide();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function resetAutoSlide() {
  clearInterval(autoSlideTimer);
  autoSlideTimer = setInterval(nextSlide, 5000);
}

// ── Init Hero ─────────────────────────────
function initHero() {
  const first = slides[0];
  heroBg.style.backgroundImage = `url('${first.bg}')`;
  heroBg.style.transition = 'opacity 0.8s ease';
  applySlide(0);

  prevBtn.addEventListener('click', prevSlide);
  nextBtn.addEventListener('click', nextSlide);

  indicators.forEach(dot => {
    dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index)));
  });

  resetAutoSlide();
}

// ── Navbar Scroll Effect ──────────────────
function initNavbar() {
  const navbar = document.getElementById('mainNavbar');
  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// ── Smooth Scroll for Anchor Links ───────
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

// ── Fade-in on Scroll ─────────────────────
function initScrollReveal() {
  const targets = document.querySelectorAll('.step-card, .trip-card, .cta-box');

  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => observer.observe(el));
}

// ── Run All ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initHero();
  initNavbar();
  initSmoothScroll();
  initScrollReveal();
});
