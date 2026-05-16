/* ===== LOADER ===== */
window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-wrap');
  if (loader) {
    setTimeout(() => loader.classList.add('hidden'), 600);
    setTimeout(() => loader.remove(), 1100);
  }
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.querySelector('.navbar');
const backTop = document.querySelector('.back-top');
window.addEventListener('scroll', () => {
  if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
  if (backTop) backTop.classList.toggle('visible', window.scrollY > 400);
});

/* ===== MOBILE MENU ===== */
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('open');
    });
  });
}

/* ===== DARK MODE ===== */
const themeBtn = document.querySelector('.theme-toggle');
if (themeBtn) {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeBtn.textContent = '☀️';
  }
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeBtn.textContent = isDark ? '🌙' : '☀️';
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
  });
}

/* ===== BACK TO TOP ===== */
if (backTop) backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== TYPING EFFECT ===== */
const typingEl = document.querySelector('.typing-text');
if (typingEl) {
  const phrases = ['Empowering Innovation & Research', 'IEEE Senior Member', 'IoT & Embedded Systems Expert', 'Women Entrepreneurship Advocate', '15+ Years in Academia'];
  let phraseIdx = 0, charIdx = 0, isDeleting = false;
  function typeLoop() {
    const current = phrases[phraseIdx];
    charIdx += isDeleting ? -1 : 1;
    typingEl.innerHTML = current.substring(0, charIdx) + '<span class="cursor">|</span>';
    let speed = isDeleting ? 30 : 60;
    if (!isDeleting && charIdx === current.length) { speed = 2000; isDeleting = true; }
    else if (isDeleting && charIdx === 0) { isDeleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; speed = 400; }
    setTimeout(typeLoop, speed);
  }
  typeLoop();
}

/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.reveal');
new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
}, { threshold: 0.15 }).observe && revealEls.forEach(el => {
  new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('active'); });
  }, { threshold: 0.15 }).observe(el);
});

/* ===== COUNT-UP ANIMATION ===== */
const statNumbers = document.querySelectorAll('.stat-number');
let statsDone = false;
function animateStats() {
  if (statsDone) return;
  statNumbers.forEach(el => {
    const target = parseInt(el.getAttribute('data-target'));
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / 1800, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - progress, 3))) + '+';
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  });
  statsDone = true;
}
const statsSection = document.querySelector('.stats-bar');
if (statsSection) {
  new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) animateStats();
  }, { threshold: 0.3 }).observe(statsSection);
}

/* ===== ACCORDION ===== */
document.querySelectorAll('.accordion-header').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

/* ===== SEARCH FILTER ===== */
const searchInput = document.querySelector('#pub-search');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.toLowerCase();
    document.querySelectorAll('.searchable-item').forEach(item => {
      item.style.display = item.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
  });
}

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ===== TOAST ===== */
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('visible');
  setTimeout(() => toast.classList.remove('visible'), 3000);
}

/* ===== CONFIRM DIALOG ===== */
let confirmCallback = null;
function showConfirm(msg, onYes) {
  const dialog = document.getElementById('confirm-dialog');
  const msgEl = document.getElementById('confirm-msg');
  if (!dialog) return;
  msgEl.textContent = msg;
  confirmCallback = onYes;
  dialog.classList.add('active');
}
document.getElementById('confirm-yes')?.addEventListener('click', () => {
  document.getElementById('confirm-dialog').classList.remove('active');
  if (confirmCallback) confirmCallback();
  confirmCallback = null;
});
document.getElementById('confirm-no')?.addEventListener('click', () => {
  document.getElementById('confirm-dialog').classList.remove('active');
  confirmCallback = null;
});

/* =========================================================
   SEMINARS — localStorage powered
   ========================================================= */
const DEFAULT_SEMINARS = [
  { id: 'default-1', title: 'IoT Architecture & Protocols', meta: 'FDP on IoT & Embedded Systems — SPPU, Pune (2023)', hasFile: false },
  { id: 'default-2', title: 'FPGA Design Flow', meta: 'National Workshop on VLSI — AICTE (2022)', hasFile: false },
  { id: 'default-3', title: 'Machine Learning Basics', meta: 'Workshop on Python for ML — ISTE Chapter, SITRC (2022)', hasFile: false },
  { id: 'default-4', title: 'Tech Startups for Women', meta: 'Seminar on Women Entrepreneurship — IEEE WIE (2021)', hasFile: false },
  { id: 'default-5', title: 'Paper Writing & Publication', meta: 'FDP on Research Methodology — SPPU, Pune (2021)', hasFile: false },
  { id: 'default-6', title: 'Embedded C Programming', meta: 'Workshop on ARM Microcontrollers — SITRC, Nashik (2020)', hasFile: false }
];

function getSeminars() {
  const stored = localStorage.getItem('seminars');
  if (!stored) {
    localStorage.setItem('seminars', JSON.stringify(DEFAULT_SEMINARS));
    return [...DEFAULT_SEMINARS];
  }
  return JSON.parse(stored);
}

function saveSeminars(list) {
  localStorage.setItem('seminars', JSON.stringify(list));
}

function renderSeminars() {
  const grid = document.getElementById('seminars-grid');
  if (!grid) return;
  const seminars = getSeminars();
  grid.innerHTML = '';
  if (seminars.length === 0) {
    grid.innerHTML = '<p style="text-align:center;color:var(--text-muted);padding:24px">No presentations yet. Upload one!</p>';
    return;
  }
  seminars.forEach(s => {
    const card = document.createElement('div');
    card.className = 'seminar-card';
    card.setAttribute('data-id', s.id);
    const viewBtn = s.hasFile
      ? `<button class="btn btn-sm btn-primary view-ppt-btn" data-id="${s.id}" title="View Presentation">View PPT</button>`
      : `<button class="btn btn-sm btn-outline" disabled title="No file attached">View PPT</button>`;
    card.innerHTML = `
      <div class="seminar-icon" title="Presentation">📊</div>
      <div class="seminar-info">
        <h4>${escapeHtml(s.title)}</h4>
        <p class="seminar-meta">${escapeHtml(s.meta)}</p>
      </div>
      ${viewBtn}
      <button class="btn-delete delete-seminar" data-id="${s.id}" title="Delete presentation">🗑</button>
    `;
    grid.appendChild(card);
  });
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Init seminars
renderSeminars();

// Upload PPT
const pptUpload = document.getElementById('ppt-upload');
if (pptUpload) {
  pptUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const ext = file.name.split('.').pop().toLowerCase();
    if (!['ppt', 'pptx', 'pdf'].includes(ext)) {
      showToast('❌ Please upload a .ppt, .pptx, or .pdf file');
      return;
    }
    // Read file as base64 for localStorage persistence
    const reader = new FileReader();
    reader.onload = function (ev) {
      const seminars = getSeminars();
      const newItem = {
        id: 'ppt-' + Date.now(),
        title: file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' '),
        meta: 'Uploaded — ' + file.name,
        hasFile: true,
        fileData: ev.target.result,
        fileType: ext
      };
      seminars.unshift(newItem);
      saveSeminars(seminars);
      renderSeminars();
      showToast('✅ Presentation uploaded successfully!');
    };
    reader.readAsDataURL(file);
    pptUpload.value = '';
  });
}

// Delete seminar
document.getElementById('seminars-grid')?.addEventListener('click', (e) => {
  const deleteBtn = e.target.closest('.delete-seminar');
  if (deleteBtn) {
    const id = deleteBtn.getAttribute('data-id');
    showConfirm('Are you sure you want to delete this PPT?', () => {
      const card = document.querySelector(`.seminar-card[data-id="${id}"]`);
      if (card) card.classList.add('removing');
      setTimeout(() => {
        const seminars = getSeminars().filter(s => s.id !== id);
        saveSeminars(seminars);
        renderSeminars();
        showToast('🗑 Presentation deleted');
      }, 300);
    });
    return;
  }
  // View PPT
  const viewBtn = e.target.closest('.view-ppt-btn');
  if (viewBtn) {
    const id = viewBtn.getAttribute('data-id');
    const seminars = getSeminars();
    const item = seminars.find(s => s.id === id);
    if (item && item.fileData) {
      if (item.fileType === 'pdf') {
        openPPTModal(item.title, item.fileData, 'pdf');
      } else {
        // Create download link for ppt/pptx
        const a = document.createElement('a');
        a.href = item.fileData;
        a.download = item.title + '.' + item.fileType;
        a.click();
        showToast('📥 Downloading ' + item.title);
      }
    }
  }
});

/* ===== PPT MODAL ===== */
const pptModal = document.getElementById('ppt-modal');
const pptModalClose = document.getElementById('ppt-modal-close');
const pptModalTitle = document.getElementById('ppt-modal-title');
const pptModalBody = document.getElementById('ppt-modal-body');

function openPPTModal(title, dataUrl, type) {
  if (!pptModal) return;
  pptModalTitle.textContent = title;
  pptModalBody.innerHTML = '<div class="ppt-loading"><div class="loader"></div><p>Loading presentation...</p></div>';
  pptModal.classList.add('active');
  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    if (type === 'pdf') {
      pptModalBody.innerHTML = `<iframe src="${dataUrl}" style="width:100%;height:60vh;border:none;border-radius:8px"></iframe>`;
    } else {
      pptModalBody.innerHTML = `<p style="color:var(--text-secondary);text-align:center">This file is best viewed in its native application. <a href="${dataUrl}" download style="color:var(--primary)">Download file →</a></p>`;
    }
  }, 800);
}

function closePPTModal() {
  if (!pptModal) return;
  pptModal.classList.remove('active');
  document.body.style.overflow = '';
}
pptModalClose?.addEventListener('click', closePPTModal);
pptModal?.addEventListener('click', (e) => { if (e.target === pptModal) closePPTModal(); });

/* =========================================================
   GALLERY — localStorage powered (base64)
   ========================================================= */
function getGalleryImages() {
  const stored = localStorage.getItem('gallery');
  return stored ? JSON.parse(stored) : [];
}

function saveGalleryImages(list) {
  localStorage.setItem('gallery', JSON.stringify(list));
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const images = getGalleryImages();
  grid.innerHTML = '';
  if (images.length === 0) {
    grid.innerHTML = '<div class="gallery-empty">No photos yet. Click "Add Photo" to upload images.</div>';
    return;
  }
  images.forEach(img => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.setAttribute('data-id', img.id);
    card.innerHTML = `
      <img src="${img.data}" alt="${escapeHtml(img.name)}" />
      <button class="btn-delete delete-gallery" data-id="${img.id}" title="Delete photo">🗑</button>
    `;
    grid.appendChild(card);
  });
}

// Init gallery
renderGallery();

// Upload images
const galleryUpload = document.getElementById('gallery-upload');
if (galleryUpload) {
  galleryUpload.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    let processed = 0;
    const images = getGalleryImages();
    files.forEach(file => {
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        images.unshift({ id: 'img-' + Date.now() + '-' + processed, name: file.name, data: ev.target.result });
        processed++;
        if (processed === files.length) {
          saveGalleryImages(images);
          renderGallery();
          showToast(`✅ ${files.length} photo${files.length > 1 ? 's' : ''} added!`);
        }
      };
      reader.readAsDataURL(file);
    });
    galleryUpload.value = '';
  });
}

// Gallery click events (view + delete)
document.getElementById('gallery-grid')?.addEventListener('click', (e) => {
  const deleteBtn = e.target.closest('.delete-gallery');
  if (deleteBtn) {
    e.stopPropagation();
    const id = deleteBtn.getAttribute('data-id');
    showConfirm('Are you sure you want to delete this photo?', () => {
      const card = document.querySelector(`.gallery-card[data-id="${id}"]`);
      if (card) card.classList.add('removing');
      setTimeout(() => {
        const images = getGalleryImages().filter(i => i.id !== id);
        saveGalleryImages(images);
        renderGallery();
        showToast('🗑 Photo deleted');
      }, 300);
    });
    return;
  }
  // View image
  const card = e.target.closest('.gallery-card');
  if (card) {
    const img = card.querySelector('img');
    if (img) openImageModal(img.src);
  }
});

/* ===== IMAGE MODAL ===== */
const imgModal = document.getElementById('img-modal');
const imgModalClose = document.getElementById('img-modal-close');
const imgModalImg = document.getElementById('img-modal-img');

function openImageModal(src) {
  if (!imgModal) return;
  imgModalImg.src = src;
  imgModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeImageModal() {
  if (!imgModal) return;
  imgModal.classList.remove('active');
  document.body.style.overflow = '';
}
imgModalClose?.addEventListener('click', closeImageModal);
imgModal?.addEventListener('click', (e) => { if (e.target === imgModal) closeImageModal(); });

/* ===== CONTACT FORM ===== */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();
    if (!name || !email || !message) { showToast('❌ Please fill in all fields'); return; }
    const subject = encodeURIComponent(`Message from ${name} via Portfolio`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.location.href = `mailto:sharvilphale@gmail.com?subject=${subject}&body=${body}`;
    showToast('✅ Opening email client...');
    contactForm.reset();
  });
}

/* ===== KEYBOARD SHORTCUTS ===== */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closePPTModal();
    closeImageModal();
    document.getElementById('confirm-dialog')?.classList.remove('active');
  }
});
