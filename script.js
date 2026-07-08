const filterButtons = document.querySelectorAll('.filter-btn');
const galleryFigures = Array.from(document.querySelectorAll('.gallery figure'));
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
const closeButton = document.querySelector('.lightbox-close');
const prevButton = document.querySelector('.lightbox-nav.prev');
const nextButton = document.querySelector('.lightbox-nav.next');
const backdrop = document.querySelector('.lightbox-backdrop');
const styleToggle = document.getElementById('styleToggle');

let currentCategory = 'all';
let currentIndex = 0;
let visibleFigures = [];
let styleMode = 'normal';

function updateVisibleFigures() {
  visibleFigures = galleryFigures.filter((figure) => {
    const category = figure.dataset.category;
    const match = currentCategory === 'all' || category === currentCategory;
    figure.classList.toggle('hidden', !match);
    return match;
  });
}

function openLightbox(index) {
  updateVisibleFigures();
  currentIndex = index >= 0 && index < visibleFigures.length ? index : 0;
  const figure = visibleFigures[currentIndex];
  const fullSrc = figure.dataset.fullSrc;
  const caption = figure.dataset.caption;

  lightboxImage.src = fullSrc;
  lightboxImage.alt = caption;
  lightboxCaption.textContent = caption;
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function showNextImage() {
  if (visibleFigures.length === 0) return;
  currentIndex = (currentIndex + 1) % visibleFigures.length;
  openLightbox(currentIndex);
}

function showPrevImage() {
  if (visibleFigures.length === 0) return;
  currentIndex = (currentIndex - 1 + visibleFigures.length) % visibleFigures.length;
  openLightbox(currentIndex);
}

function handleThumbnailClick(event) {
  const figure = event.currentTarget;
  const index = visibleFigures.indexOf(figure);
  openLightbox(index);
}

function handleFilterClick(event) {
  const button = event.currentTarget;
  currentCategory = button.dataset.category;

  filterButtons.forEach((btn) => btn.classList.remove('active'));
  button.classList.add('active');

  updateVisibleFigures();
}

function handleKeyDown(event) {
  if (!lightbox.classList.contains('open')) return;

  switch (event.key) {
    case 'Escape':
      closeLightbox();
      break;
    case 'ArrowRight':
      showNextImage();
      break;
    case 'ArrowLeft':
      showPrevImage();
      break;
    default:
      break;
  }
}

function handleBackdropClick(event) {
  if (event.target.dataset.close === 'true') {
    closeLightbox();
  }
}

function toggleStyleMode() {
  if (styleMode === 'normal') {
    styleMode = 'grayscale';
    document.body.classList.add('grayscale');
    styleToggle.textContent = 'Toggle Sepia';
  } else if (styleMode === 'grayscale') {
    styleMode = 'sepia';
    document.body.classList.remove('grayscale');
    document.body.classList.add('sepia');
    styleToggle.textContent = 'Toggle Normal';
  } else {
    styleMode = 'normal';
    document.body.classList.remove('sepia');
    styleToggle.textContent = 'Toggle Grayscale';
  }
}

filterButtons.forEach((button) => {
  button.addEventListener('click', handleFilterClick);
});

galleryFigures.forEach((figure) => {
  figure.addEventListener('click', () => {
    updateVisibleFigures();
    const index = visibleFigures.indexOf(figure);
    openLightbox(index);
  });
});

closeButton.addEventListener('click', closeLightbox);
backdrop.addEventListener('click', handleBackdropClick);
nextButton.addEventListener('click', showNextImage);
prevButton.addEventListener('click', showPrevImage);
window.addEventListener('keydown', handleKeyDown);
styleToggle.addEventListener('click', toggleStyleMode);

updateVisibleFigures();
