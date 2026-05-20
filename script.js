// =========================================================
// Hero carousel — auto-rotates every 3 seconds
// =========================================================
const track  = document.getElementById('carouselTrack');
const dotsEl = document.getElementById('carouselDots');
const prevBtn = document.getElementById('prevSlide');
const nextBtn = document.getElementById('nextSlide');

if (track) {
  const slides = track.children;
  const total  = slides.length;
  let index = 0;
  let timer;
  const INTERVAL = 3000;

  // Build dots
  for (let i = 0; i < total; i++) {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Go to slide ${i + 1}`);
    b.addEventListener('click', () => goTo(i, true));
    dotsEl.appendChild(b);
  }
  const dots = dotsEl.children;

  const update = () => {
    track.style.transform = `translateX(-${index * 100}%)`;
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.toggle('is-active', i === index);
    }
  };

  const goTo = (i, fromUser = false) => {
    index = (i + total) % total;
    update();
    if (fromUser) restart();
  };

  const next = () => goTo(index + 1);
  const prev = () => goTo(index - 1, true);

  const start = () => { timer = setInterval(next, INTERVAL); };
  const stop  = () => { clearInterval(timer); };
  const restart = () => { stop(); start(); };

  prevBtn.addEventListener('click', () => { prev(); });
  nextBtn.addEventListener('click', () => { goTo(index + 1, true); });

  const carousel = document.getElementById('carousel');
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);

  // pause when tab inactive
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else start();
  });

  update();
  start();
}

// =========================================================
// Video row — horizontal nav buttons (scroll on mobile)
// =========================================================
const videoTrack = document.getElementById('videoTrack');
const videoPrev  = document.getElementById('videoPrev');
const videoNext  = document.getElementById('videoNext');
if (videoTrack && videoPrev && videoNext) {
  const step = () => videoTrack.firstElementChild?.getBoundingClientRect().width + 22 || 300;
  videoPrev.addEventListener('click', () => videoTrack.scrollBy({ left: -step(), behavior: 'smooth' }));
  videoNext.addEventListener('click', () => videoTrack.scrollBy({ left:  step(), behavior: 'smooth' }));
}

// =========================================================
// Mobile nav toggle + search toggle
// =========================================================
const toggle = document.getElementById('navToggle');
const links = document.getElementById('navLinks');
if (toggle && links) {
  toggle.addEventListener('click', () => links.classList.toggle('is-open'));
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('is-open'))
  );
}

const searchToggle = document.getElementById('searchToggle');
const searchRow    = document.querySelector('.nav__search-mobile');
if (searchToggle && searchRow) {
  searchToggle.addEventListener('click', () => {
    searchRow.classList.toggle('is-open');
    const input = searchRow.querySelector('input');
    if (searchRow.classList.contains('is-open') && input) setTimeout(() => input.focus(), 100);
  });
}

// =========================================================
// Footer year
// =========================================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
