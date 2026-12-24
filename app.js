(() => {
  const toast = document.getElementById('toast');
  const qrModal = document.getElementById('qrModal');
  const qrImage = document.getElementById('qrImage');
  const qrError = document.getElementById('qrError');
  const downloadQrBtn = document.getElementById('downloadQrBtn');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIconSun = document.getElementById('themeIconSun');
  const themeIconMoon = document.getElementById('themeIconMoon');

  let toastTimer = null;

  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  async function copyUrl() {
    const url = window.location.href.split('#')[0];
    try {
      await navigator.clipboard.writeText(url);
      showToast('Profile link copied!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast('Profile link copied!');
    }
  }

  async function shareProfile() {
    const url = window.location.href.split('#')[0];
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Kuruva Siva — M.Tech (Computer Science) | AI, ML & Data Science',
          text: 'Official portfolio of Kuruva Siva — IJIRT 2026 published researcher with 20 verified credentials.',
          url,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    copyUrl();
  }

  function openQr() {
    qrError.classList.add('hidden');
    qrImage.classList.remove('hidden');
    qrImage.src = './assets/kuruva-siva-qr.png';
    downloadQrBtn.href = './assets/kuruva-siva-qr.png';
    qrModal.classList.remove('hidden');
  }

  qrImage.addEventListener('error', () => {
    qrImage.classList.add('hidden');
    qrError.classList.remove('hidden');
  });

  document.getElementById('shareBtn').addEventListener('click', shareProfile);
  document.getElementById('copyLinkBtn').addEventListener('click', copyUrl);
  document.getElementById('copyQrLinkBtn').addEventListener('click', copyUrl);
  document.getElementById('openQrBtn').addEventListener('click', openQr);
  document.getElementById('footerQrBtn').addEventListener('click', openQr);
  document.getElementById('closeQrBtn').addEventListener('click', () => qrModal.classList.add('hidden'));
  qrModal.addEventListener('click', (e) => {
    if (e.target === qrModal) qrModal.classList.add('hidden');
  });

  // Reusable Lightbox for IJIRT & Edu-versity JPG Certificates
  document.querySelectorAll('[data-lightbox]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (trigger.tagName === 'A' && (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)) {
        return;
      }
      e.preventDefault();
      lightboxImg.src = trigger.getAttribute('data-lightbox');
      lightboxTitle.textContent = trigger.getAttribute('data-title') || 'Certificate Preview';
      lightboxModal.classList.remove('hidden');
    });
  });

  document.getElementById('closeLightboxBtn').addEventListener('click', () => lightboxModal.classList.add('hidden'));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.add('hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      qrModal.classList.add('hidden');
      lightboxModal.classList.add('hidden');
    }
  });

  // Theme Toggle (default dark obsidian; click to switch light studio)
  themeToggleBtn.addEventListener('click', () => {
    const isLight = document.body.classList.toggle('light');
    themeIconSun.classList.toggle('hidden', isLight);
    themeIconMoon.classList.toggle('hidden', !isLight);
  });

  // Interactive Certificate Category Filter
  const filterBtns = Array.from(document.querySelectorAll('.filter-btn'));
  const certTiles = Array.from(document.querySelectorAll('.cert-tile'));
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      certTiles.forEach((tile) => {
        const match = filter === 'all' || tile.getAttribute('data-cat') === filter;
        tile.classList.toggle('hidden', !match);
      });
    });
  });
})();
