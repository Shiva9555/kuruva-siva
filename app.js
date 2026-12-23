(() => {
  const toast = document.getElementById('toast');
  const qrModal = document.getElementById('qrModal');
  const qrImage = document.getElementById('qrImage');
  const qrError = document.getElementById('qrError');
  const downloadQrBtn = document.getElementById('downloadQrBtn');
  const certModal = document.getElementById('certModal');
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
          title: 'Kuruva Siva — Data Science, AI & Machine Learning',
          text: 'Check out Kuruva Siva’s official profile, IJIRT 2026 research, projects, and social links.',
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
    const url = window.location.href.split('#')[0];
    const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=220x220&margin=6&data=${encodeURIComponent(url)}`;
    qrError.classList.add('hidden');
    qrImage.classList.remove('hidden');
    qrImage.src = qrApi;
    downloadQrBtn.href = qrApi;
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

  function openCert() {
    certModal.classList.remove('hidden');
  }
  document.getElementById('viewCertBtn').addEventListener('click', openCert);
  document.getElementById('certThumbBtn').addEventListener('click', openCert);
  document.getElementById('closeCertBtn').addEventListener('click', () => certModal.classList.add('hidden'));
  certModal.addEventListener('click', (e) => {
    if (e.target === certModal) certModal.classList.add('hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      qrModal.classList.add('hidden');
      certModal.classList.add('hidden');
    }
  });

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    themeIconSun.classList.toggle('hidden', isDark);
    themeIconMoon.classList.toggle('hidden', !isDark);
  });
})();
