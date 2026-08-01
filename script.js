// Menú móvil
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.main-nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Enlace activo según la sección visible
const sections = [...document.querySelectorAll('section[id], footer[id]')];
const navLinks = new Map(
  [...nav.querySelectorAll('a[href^="#"]:not(.nav-cta)')]
    .map(a => [a.getAttribute('href').slice(1), a])
);

const spy = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.remove('is-active'));
    navLinks.get(entry.target.id)?.classList.add('is-active');
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach(s => spy.observe(s));

// Carrusel de testimonios
const track = document.getElementById('testimonial-track');

document.querySelectorAll('.testimonial-nav .circle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const dir = Number(btn.dataset.dir);
    const card = track.querySelector('.testimonial');
    if (!card) return;
    track.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: 'smooth' });
  });
});

// Puntos del carrusel de proyectos
const dots = [...document.querySelectorAll('.dot')];

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    dots.forEach(d => {
      d.classList.remove('is-active');
      d.setAttribute('aria-selected', 'false');
    });
    dot.classList.add('is-active');
    dot.setAttribute('aria-selected', 'true');
    document.querySelectorAll('.work-card')[i]
      ?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  });
});
