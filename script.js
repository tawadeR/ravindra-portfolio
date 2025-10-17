// Basic interactivity: mobile nav toggle, smooth scroll, contact form (front-end)
document.addEventListener('DOMContentLoaded', () => {
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navLinks = nav.querySelectorAll('a');

  navToggle.addEventListener('click', () => {
    nav.classList.toggle('show');
    // animate hamburger color
    navToggle.classList.toggle('open');
  });

  // Close mobile nav when link clicked
  navLinks.forEach(a => a.addEventListener('click', () => {
    if (nav.classList.contains('show')) nav.classList.remove('show');
  }));

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Set current year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Contact form simple handling and validation
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      const name = formData.get('name')?.trim();
      const email = formData.get('email')?.trim();
      const message = formData.get('message')?.trim();

      // Basic validation
      if (!name || !email || !message) {
        formMsg.textContent = 'Please fill all fields.';
        formMsg.style.color = '#fca5a5';
        return;
      }

      // Simulate submission (since there's no backend)
      formMsg.style.color = '';
      formMsg.textContent = 'Sending...';

      setTimeout(() => {
        formMsg.style.color = '#9be7b9';
        formMsg.textContent = 'Thanks! Your message was received (demo).';
        form.reset();
      }, 800);
    });
  }
});
