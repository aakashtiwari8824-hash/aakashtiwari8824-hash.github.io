// Mobile menu toggle
const menuToggleBtn = document.getElementById('mobile-menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const mobileNavLinks = document.querySelectorAll('[data-mobile-nav-link]');

function closeMobileMenu() {
  if (!menuToggleBtn || !mobileMenu) return;
  mobileMenu.classList.add('hidden');
  menuToggleBtn.setAttribute('aria-expanded', 'false');
  const icon = menuToggleBtn.querySelector('.material-symbols-outlined');
  if (icon) icon.textContent = 'menu';
}

if (menuToggleBtn && mobileMenu) {
  menuToggleBtn.addEventListener('click', function () {
    const isExpanded = menuToggleBtn.getAttribute('aria-expanded') === 'true';
    menuToggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.classList.toggle('hidden');
    const icon = menuToggleBtn.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = isExpanded ? 'menu' : 'close';
  });

  mobileNavLinks.forEach(function (link) {
    link.addEventListener('click', closeMobileMenu);
  });

  window.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMobileMenu();
  });
}

// Profile photo fallback if image is missing
const profilePhoto = document.getElementById('profile-photo');
const profileFallback = document.getElementById('profile-photo-fallback');

if (profilePhoto && profileFallback) {
  profilePhoto.addEventListener('error', function () {
    profilePhoto.classList.add('hidden');
    profileFallback.classList.remove('hidden');
  });
}

// Skill category filter
const filterButtons = document.querySelectorAll('[data-skill-filter]');
const skillCards = document.querySelectorAll('[data-skill-category]');

filterButtons.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const selectedCategory = btn.getAttribute('data-skill-filter') || 'all';

    filterButtons.forEach(function (otherBtn) {
      const isSelected = otherBtn === btn;
      otherBtn.setAttribute('aria-pressed', String(isSelected));
      otherBtn.classList.toggle('is-active', isSelected);
    });

    skillCards.forEach(function (card) {
      const cardCategory = card.getAttribute('data-skill-category');
      if (selectedCategory === 'all' || cardCategory === selectedCategory) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Scroll-triggered skill bar animation
const animatedBars = document.querySelectorAll('.skill-bar-fill');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  animatedBars.forEach(function (bar) {
    observer.observe(bar);
  });
} else {
  animatedBars.forEach(function (bar) {
    bar.classList.add('is-visible');
  });
}

// Contact form mailto handler
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('contact-form-feedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const nameEl = document.getElementById('contact-name');
    const emailEl = document.getElementById('contact-email');
    const subjectEl = document.getElementById('contact-subject');
    const messageEl = document.getElementById('contact-message');

    const senderName = nameEl && nameEl.value.trim() ? nameEl.value.trim() : 'there';
    const senderEmail = emailEl ? emailEl.value.trim() : '';
    const subject =
      subjectEl && subjectEl.value.trim() ? subjectEl.value.trim() : 'Portfolio Inquiry';
    const message = messageEl ? messageEl.value.trim() : '';

    const body =
      'Hi Aakash,\n\n' +
      message +
      '\n\nFrom: ' +
      senderName +
      (senderEmail ? ' (' + senderEmail + ')' : '');

    const mailtoUrl =
      'mailto:aakashtiwari8824@gmail.com?subject=' +
      encodeURIComponent(subject) +
      '&body=' +
      encodeURIComponent(body);

    formFeedback.textContent = '';
    formFeedback.appendChild(
      document.createTextNode('Thanks, ' + senderName + '! Your message is ready — ')
    );
    const link = document.createElement('a');
    link.href = mailtoUrl;
    link.textContent = 'open in your email client';
    formFeedback.appendChild(link);
    formFeedback.appendChild(
      document.createTextNode(' to send directly to aakashtiwari8824@gmail.com.')
    );
    formFeedback.classList.remove('hidden');

    window.location.href = mailtoUrl;
  });
}