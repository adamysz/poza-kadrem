const filters = document.querySelectorAll('.filter');
const photos = document.querySelectorAll('.photo');
filters.forEach((button) => button.addEventListener('click', () => {
  filters.forEach((item) => item.classList.toggle('active', item === button));
  const category = button.dataset.filter;
  photos.forEach((photo) => {
    photo.hidden = category !== 'all' && photo.dataset.category !== category;
  });
}));

const lightbox = document.querySelector('.lightbox');
const lightboxImage = lightbox.querySelector('img');
const caption = lightbox.querySelector('.lightbox-caption');
photos.forEach((photo) => photo.addEventListener('click', () => {
  const image = photo.querySelector('img');
  lightboxImage.src = image.src.replace(/w=\d+/, 'w=1800');
  lightboxImage.alt = image.alt;
  caption.children[0].textContent = photo.dataset.title;
  caption.children[1].textContent = photo.dataset.place;
  lightbox.showModal();
}));
lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('open', !isOpen);
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuButton.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
}));
