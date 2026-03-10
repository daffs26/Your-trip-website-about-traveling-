/* ═══════════════════════════════════════════
   YOUR TRIP — profile.js
═══════════════════════════════════════════ */

// ── Profile Tabs ──────────────────────────
const profileTabs = document.querySelectorAll('.profile-tab');
const tabPanes    = document.querySelectorAll('.tab-pane');

profileTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    profileTabs.forEach(t => t.classList.remove('active'));
    tabPanes.forEach(p => p.classList.remove('active'));

    tab.classList.add('active');
    const target = document.getElementById('tab-' + tab.dataset.tab);
    if (target) target.classList.add('active');
  });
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

// ── Edit Profile Modal ────────────────────
const editModalOverlay = document.getElementById('editModalOverlay');
const editModalClose   = document.getElementById('editModalClose');
const btnEditProfile   = document.getElementById('btnEditProfile');

btnEditProfile?.addEventListener('click', () => {
  editModalOverlay.classList.add('open');
});

editModalClose?.addEventListener('click', () => {
  editModalOverlay.classList.remove('open');
});

editModalOverlay?.addEventListener('click', e => {
  if (e.target === editModalOverlay) editModalOverlay.classList.remove('open');
});

// ── Theme Color Picker ────────────────────
const themePreviewBar   = document.getElementById('themePreviewBar');
const themePreviewLabel = document.getElementById('themePreviewLabel');

document.querySelectorAll('.theme-color').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.theme-color').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const color = btn.dataset.color;
    document.documentElement.style.setProperty('--accent', color);

    if (themePreviewBar)   themePreviewBar.style.background = color;
    if (themePreviewLabel) themePreviewLabel.textContent = color;
  });
});

// ── Unfollow Toggle ───────────────────────
document.querySelectorAll('.btn-unfollow').forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.textContent.trim() === 'Mengikuti') {
      btn.textContent = 'Ikuti';
      btn.style.background = 'rgba(233,69,96,0.1)';
      btn.style.borderColor = 'rgba(233,69,96,0.3)';
      btn.style.color = 'var(--accent)';
    } else {
      btn.textContent = 'Mengikuti';
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.style.color = '';
    }
  });
});

// ── New Trip Card ─────────────────────────
document.getElementById('cardNewTrip')?.addEventListener('click', () => {
  window.location.href = 'dashboard.html';
});

// ── Share Button ──────────────────────────
document.getElementById('shareBtn')?.addEventListener('click', () => {
  if (navigator.share) {
    navigator.share({
      title: 'Rizky Mahendra · Your Trip',
      text: 'Lihat profil perjalanan saya di Your Trip!',
      url: window.location.href,
    });
  } else {
    navigator.clipboard.writeText(window.location.href).then(() => {
      const btn = document.getElementById('shareBtn');
      const icon = btn.querySelector('i');
      icon.className = 'bi bi-check-lg';
      setTimeout(() => { icon.className = 'bi bi-share-fill'; }, 2000);
    });
  }
});

// ── Scroll Reveal ─────────────────────────
function initScrollReveal() {
  const targets = document.querySelectorAll('.trip-card, .side-card, .about-card, .following-card');
  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
  });

  const obs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 60);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => obs.observe(el));
}

// ── Followers / Following Tabs ────────────
document.getElementById('followersBtn')?.addEventListener('click', () => {
  profileTabs.forEach(t => t.classList.remove('active'));
  tabPanes.forEach(p => p.classList.remove('active'));
  const tab = document.querySelector('[data-tab="following"]');
  if (tab) tab.classList.add('active');
  const pane = document.getElementById('tab-following');
  if (pane) pane.classList.add('active');
});

document.getElementById('followingBtn')?.addEventListener('click', () => {
  profileTabs.forEach(t => t.classList.remove('active'));
  tabPanes.forEach(p => p.classList.remove('active'));
  const tab = document.querySelector('[data-tab="following"]');
  if (tab) tab.classList.add('active');
  const pane = document.getElementById('tab-following');
  if (pane) pane.classList.add('active');
});

// ── Init ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initScrollReveal();
});
