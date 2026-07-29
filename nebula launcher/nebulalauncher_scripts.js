const sidebarToggle = document.querySelector('.sidebar-toggle');
const sideSidebar = document.getElementById('sideSidebar');
const sidebarClose = document.querySelector('.side-menu-close');
const modal = document.getElementById('downloadModal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeButtons = document.querySelectorAll('.modal-close, .modal-close-btn');
const platformButtons = document.querySelectorAll('.platform-btn');
const scrollProgress = document.getElementById('scrollProgress');
const downloadNowBtn = document.getElementById('downloadNowBtn');
const modalProgressLabel = document.getElementById('modalProgressLabel');
const modalProgressFill = document.getElementById('modalProgressFill');
const sidebarLinks = document.querySelectorAll('.sidebar-links a');
const sections = document.querySelectorAll('main section[id], section#download');
const lightbox = document.getElementById('imageLightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.querySelector('.lightbox-close');

let downloadInterval = null;

document.body.classList.add('preload');

window.addEventListener('load', () => {
  document.body.classList.remove('preload');
  document.querySelectorAll('.reveal').forEach((item, index) => {
    setTimeout(() => item.classList.add('is-visible'), 120 * index);
  });
  updateScrollProgress();
  updateActiveNavigation();
  attachLightboxHandlers();
});

window.addEventListener('scroll', () => {
  updateScrollProgress();
  updateActiveNavigation();
});

if (sidebarToggle && sideSidebar) {
  sidebarToggle.addEventListener('click', () => {
    sideSidebar.classList.add('open');
    sideSidebar.setAttribute('aria-hidden', 'false');
  });
}

if (sidebarClose && sideSidebar) {
  sidebarClose.addEventListener('click', () => {
    sideSidebar.classList.remove('open');
    sideSidebar.setAttribute('aria-hidden', 'true');
  });
}

if (sideSidebar) {
  sideSidebar.addEventListener('click', (event) => {
    if (event.target === sideSidebar) {
      sideSidebar.classList.remove('open');
      sideSidebar.setAttribute('aria-hidden', 'true');
    }
  });
}

sidebarLinks.forEach((link) => {
  link.addEventListener('click', () => {
    sideSidebar?.classList.remove('open');
    sideSidebar?.setAttribute('aria-hidden', 'true');
  });
});

function updateScrollProgress() {
  if (!scrollProgress) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  scrollProgress.querySelector('span').style.width = `${percent}%`;
}

function updateActiveNavigation() {
  const offset = window.innerHeight * 0.25;
  sections.forEach((section) => {
    const top = section.getBoundingClientRect().top;
    const id = section.getAttribute('id');
    const sideLink = document.querySelector(`.sidebar-links a[href="#${id}"]`);
    if (!sideLink) return;
    const isActive = top <= offset && top + section.offsetHeight > offset;
    sideLink.classList.toggle('active', isActive);
  });
}

function openDownloadModal(platform) {
  if (!modal || !modalTitle || !modalText || !modalProgressFill || !modalProgressLabel) return;

  const label = platform === 'macOS' ? 'macOS' : 'Windows';
  modalTitle.textContent = `Download Agent 1 Launcher for ${label}`;
  modalText.textContent = `The Agent 1 launcher for ${label} is ready. Select Start Download to begin your installation.`;
  modalProgressLabel.textContent = 'Ready to start';
  modalProgressFill.style.width = '0%';
  modal.classList.add('open');
  document.body.classList.add('modal-open');
}

platformButtons.forEach((button) => {
  button.addEventListener('click', () => {
    openDownloadModal(button.dataset.platform || 'Windows');
  });
});

closeButtons.forEach((button) => {
  button.addEventListener('click', closeModal);
});

modal?.addEventListener('click', (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

lightboxClose?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox();
  }
});

function closeModal() {
  modal?.classList.remove('open');
  document.body.classList.remove('modal-open');
  clearInterval(downloadInterval);
  if (downloadNowBtn) downloadNowBtn.disabled = false;
}

function openLightbox(src, alt) {
  if (!lightbox || !lightboxImage || !lightboxCaption) return;
  lightboxImage.src = src;
  lightboxImage.alt = alt;
  lightboxCaption.textContent = alt;
  lightbox.classList.add('open');
  document.body.classList.add('modal-open');
}

function closeLightbox() {
  lightbox?.classList.remove('open');
  document.body.classList.remove('modal-open');
  if (lightboxImage) lightboxImage.src = '';
}

function attachLightboxHandlers() {
  const images = document.querySelectorAll('img');
  images.forEach((img) => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
      openLightbox(img.src, img.alt || 'Image preview');
    });
  });

  const carImages = document.querySelectorAll('.car-image');
  carImages.forEach((wrapper) => {
    wrapper.addEventListener('click', (event) => {
      if (event.target.closest('button')) return;
      const img = wrapper.querySelector('img');
      if (img) openLightbox(img.src, img.alt || 'Image preview');
    });
  });

  const carViewButtons = document.querySelectorAll('.car-card .btn-primary');
  carViewButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const card = button.closest('.car-card');
      const img = card?.querySelector('.car-image img');
      if (img) openLightbox(img.src, img.alt || 'Image preview');
    });
  });
}

function downloadLauncher() {
  const link = document.createElement('a');
  link.href = 'downloads/commingsoon.rtf';
  link.download = 'Agent1_Setup.exe';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

function animateDownloadSequence() {
  if (!modalProgressFill || !modalProgressLabel || !downloadNowBtn) return;
  if (downloadNowBtn.disabled) return;

  downloadNowBtn.disabled = true;
  modalProgressLabel.textContent = 'Preparing files...';
  let progress = 0;

  downloadInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 12) + 6;
    progress = Math.min(progress, 100);
    modalProgressFill.style.width = `${progress}%`;

    if (progress < 40) {
      modalProgressLabel.textContent = 'Validating assets...';
    } else if (progress < 70) {
      modalProgressLabel.textContent = 'Creating secure connection...';
    } else if (progress < 95) {
      modalProgressLabel.textContent = 'Finalizing installation...';
    } else {
      modalProgressLabel.textContent = 'Download ready. Starting now.';
    }

    if (progress >= 100) {
      clearInterval(downloadInterval);
      setTimeout(downloadLauncher, 250);
      setTimeout(() => {
        modalProgressLabel.textContent = 'Download complete.';
        downloadNowBtn.disabled = false;
      }, 800);
    }
  }, 180);
}

downloadNowBtn?.addEventListener('click', animateDownloadSequence);

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => observer.observe(item));
