/* Mobile navigation, contact form demo feedback, and footer year. */
(() => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const year = document.getElementById('year');

  // Keep the copyright year current.
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Toggle the small-screen navigation and keep its accessible state updated.
  if (menuToggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        menuToggle.focus();
      }
    });

    // If the page is resized to desktop, clear the mobile menu state.
    window.addEventListener('resize', () => {
      if (window.innerWidth > 640) {
        closeMenu();
      }
    });
  }

  // This is front-end-only feedback; it does not send or store the message.
  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!contactForm.reportValidity()) {
        return;
      }

      const formData = new FormData(contactForm);
      const name = String(formData.get('name') || '').trim();
      const greeting = name ? `Thanks, ${name}.` : 'Thanks.';
      formStatus.textContent = `${greeting} This demo form is not connected yet, so your message was not sent.`;
      contactForm.reset();
    });
  }
})();
