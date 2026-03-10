/* ═══════════════════════════════════════════
   YOUR TRIP — dashboard.js
═══════════════════════════════════════════ */

// ── Sidebar Toggle ────────────────────────
const sidebar        = document.getElementById('sidebar');
const sidebarToggle  = document.getElementById('sidebarToggle');
const sidebarClose   = document.getElementById('sidebarClose');
const sidebarOverlay = document.getElementById('sidebarOverlay');

function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

sidebarToggle?.addEventListener('click', openSidebar);
sidebarClose?.addEventListener('click', closeSidebar);
sidebarOverlay?.addEventListener('click', closeSidebar);

// ── Page Navigation ───────────────────────
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('.sidebar-link[data-page]');

function showPage(pageId) {
  pages.forEach(p => p.classList.remove('active'));
  navLinks.forEach(l => l.classList.remove('active'));

  const target = document.getElementById('page-' + pageId);
  if (target) target.classList.add('active');

  navLinks.forEach(l => {
    if (l.dataset.page === pageId) l.classList.add('active');
  });

  if (window.innerWidth < 992) closeSidebar();
}

navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});

// ── "Lihat semua" links inside pages ─────
document.querySelectorAll('.link-accent[data-page]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    showPage(link.dataset.page);
  });
});

// ── Modal Buat Trip ───────────────────────
const modalOverlay = document.getElementById('modalOverlay');
const modalClose   = document.getElementById('modalClose');
const btnNewTrip   = document.getElementById('btnNewTrip');
const btnNewTrip2  = document.getElementById('btnNewTrip2');

function openModal() { modalOverlay.classList.add('open'); }
function closeModal() { modalOverlay.classList.remove('open'); }

btnNewTrip?.addEventListener('click', openModal);
btnNewTrip2?.addEventListener('click', openModal);
modalClose?.addEventListener('click', closeModal);
modalOverlay?.addEventListener('click', e => {
  if (e.target === modalOverlay) closeModal();
});

// ── Filter Tabs ───────────────────────────
document.querySelectorAll('.filter-tabs').forEach(group => {
  group.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      group.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });
});

// ── Like Button Toggle ────────────────────
document.querySelectorAll('.like-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const isLiked = btn.classList.toggle('liked');
    const icon = btn.querySelector('i');
    icon.className = isLiked ? 'bi bi-heart-fill' : 'bi bi-heart';

    const countText = btn.textContent.trim();
    const count = parseInt(countText.replace(/[^0-9]/g, ''));
    const newCount = isLiked ? count + 1 : count - 1;
    btn.innerHTML = `<i class="bi bi-heart${isLiked ? '-fill' : ''}"></i> ${newCount}`;
  });
});

// ── Follow Button Toggle ──────────────────
document.querySelectorAll('.btn-follow').forEach(btn => {
  btn.addEventListener('click', () => {
    const isFollowing = btn.classList.toggle('following');
    btn.textContent = isFollowing ? 'Mengikuti' : 'Ikuti';
  });
});

// ── Theme Color Picker (Settings) ────────
document.querySelectorAll('.theme-color').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.theme-color').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const color = btn.dataset.color;
    document.documentElement.style.setProperty('--accent', color);
  });
});

// ── Animate Stats Bars on Scroll ─────────
function animateBars() {
  document.querySelectorAll('.dest-bar-fill').forEach(bar => {
    const targetW = bar.style.width;
    bar.style.width = '0%';
    setTimeout(() => { bar.style.width = targetW; }, 100);
  });
}

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateBars();
      observer.disconnect();
    }
  });
}, { threshold: 0.3 });

const statsPage = document.getElementById('page-stats');
if (statsPage) observer.observe(statsPage);

// ── Init ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  showPage('home');
});
