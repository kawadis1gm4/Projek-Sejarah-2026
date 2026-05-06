const startBtn = document.getElementById('startBtn');
const navLinks = document.querySelectorAll('.main-nav a');
const siteHeader = document.querySelector('.site-header');
const revealSelectors = ['.hero-copy', '.hero-panel', '.section-header', '.timeline-card', '.feature-card', '.glass-card'];

startBtn?.addEventListener('click', () => {
  document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' });
});

function updateActiveLink() {
  const sections = ['home', 'timeline', 'bidang', 'tokoh', 'dampak'];
  const scrollPosition = window.scrollY + window.innerHeight / 3;

  sections.forEach((id) => {
    const section = document.getElementById(id);
    const link = document.querySelector(`.main-nav a[href='#${id}']`);
    if (!section || !link) return;

    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;

    if (scrollPosition >= top && scrollPosition < bottom) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

function updateHeaderScroll() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 20);
}

function initScrollReveal() {
  const revealElements = document.querySelectorAll(revealSelectors.join(','));
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    });
  }, {
    threshold: 0.15,
  });

  revealElements.forEach((element) => {
    element.classList.add('scroll-reveal');
    observer.observe(element);
  });
}

window.addEventListener('scroll', () => {
  updateActiveLink();
  updateHeaderScroll();
});

window.addEventListener('load', () => {
  updateActiveLink();
  updateHeaderScroll();
  initScrollReveal();
});
