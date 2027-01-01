document.getElementById('yr').textContent = new Date().getFullYear();
  function toggleNav() {
    document.getElementById('navLinks').classList.toggle('open');
  }

  document.getElementById('hamburger').addEventListener('click', toggleNav);
  document.getElementById('scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Scroll-to-top visibility
  const scrollBtn = document.getElementById('scrollTop');
  window.addEventListener('scroll', () => {
    scrollBtn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  // Smooth-scroll anchor links with navbar offset + close mobile nav
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
        document.getElementById('navLinks').classList.remove('open');
      }
    });
  });
