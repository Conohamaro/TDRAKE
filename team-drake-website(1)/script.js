const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('nav');
const topBtn = document.getElementById('topBtn');
document.getElementById('year').textContent = new Date().getFullYear();

menuBtn?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  nav.style.display = open ? 'flex' : '';
  if (open) {
    nav.style.position = 'absolute';
    nav.style.top = '78px';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.padding = '22px 6vw';
    nav.style.flexDirection = 'column';
    nav.style.background = 'rgba(7,7,7,.97)';
  }
});

window.addEventListener('scroll', () => {
  topBtn.classList.toggle('show', window.scrollY > 500);
});

topBtn.addEventListener('click', () => window.scrollTo({top: 0, behavior: 'smooth'}));

document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  if (window.innerWidth <= 850) nav.style.display = 'none';
}));

// Small reveal animation using IntersectionObserver.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.team-card, .about-copy, .about-image, .whatsapp-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(25px)';
  el.style.transition = 'opacity .7s ease, transform .7s ease';
  observer.observe(el);
});
