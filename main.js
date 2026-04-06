// ==============================
// Warisan Agro - Main JavaScript
// ==============================

// Mobile nav toggle
document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
      toggle.textContent = navLinks.classList.contains('open') ? '\u2715' : '\u2630';
    });

    // Close nav when a link is clicked (mobile)
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        navLinks.classList.remove('open');
        toggle.textContent = '\u2630';
      });
    });
  }
});

// Contact form handler (demo — shows success message)
function handleSubmit(e) {
  e.preventDefault();
  var status = document.getElementById('formStatus');
  if (status) {
    status.style.display = 'block';
    status.textContent = 'Thank you! Your message has been sent. We will get back to you soon.';
  }
  e.target.reset();
}

// Navbar background on scroll
window.addEventListener('scroll', function () {
  var navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.18)';
    } else {
      navbar.style.boxShadow = '0 2px 12px rgba(0,0,0,0.10)';
    }
  }
});
