  function toggleNav() {
    document.getElementById('navLinks').classList.toggle('open');
  }

  document.getElementById('hamburger').addEventListener('click', toggleNav);
  document.getElementById('scrollTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Contact form submission
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      const btn = form.querySelector('.form-submit');
      btn.textContent = 'Sending…';
      btn.disabled = true;
      try {
        const res = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });
        if (res.ok) {
          form.style.display = 'none';
          successMsg.style.display = 'block';
        } else {
          btn.textContent = 'Something went wrong — call (515) 865-5270';
          btn.disabled = false;
        }
      } catch {
        btn.textContent = 'Error — please call (515) 865-5270';
        btn.disabled = false;
      }
    });
  }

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
