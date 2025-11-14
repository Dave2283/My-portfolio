// === Smooth Scrolling for Navigation ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Close mobile menu when clicking a link
    document.querySelector('.nav-menu')?.classList.remove('active');
    document.querySelector('.hamburger')?.classList.remove('active');
  });
});

// === Navbar Scroll Effect ===
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  navbar.style.background = scrollY > 100 
    ? 'rgba(15, 15, 35, 0.98)' 
    : 'rgba(15, 15, 35, 0.95)';
  navbar.style.boxShadow = scrollY > 100 
    ? '0 2px 20px rgba(0,0,0,0.3)' 
    : 'none';
});

// === Mobile Menu Toggle ===
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

// === Character Interaction ===
const character = document.querySelector('.character');
const characterHead = document.querySelector('.character-head');

if (character && characterHead) {
  character.addEventListener('click', () => {
    character.classList.add('jump');
    setTimeout(() => character.classList.remove('jump'), 500);
  });

  // Head follows cursor slightly
  document.addEventListener('mousemove', e => {
    const rect = characterHead.getBoundingClientRect();
    const offsetX = ((e.clientX - (rect.left + rect.width / 2)) / window.innerWidth) * 10;
    characterHead.style.transform = `rotate(${offsetX}deg)`;
  });
}

// === Reveal Animations on Scroll ===
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.section-title, .about-content, .project-card, .contact-content')
  .forEach(el => {
    el.classList.add('fade-up');
    observer.observe(el);
  });

// === Contact Form Handler ===
const contactForm = document.querySelector('.contact-form');
contactForm?.addEventListener('submit', e => {
  e.preventDefault();

  const name = contactForm.querySelector('input[type="text"]').value.trim();
  const email = contactForm.querySelector('input[type="email"]').value.trim();
  const message = contactForm.querySelector('textarea').value.trim();

  if (!name || !email || !message) {
    return showToast('⚠️ Please fill in all fields', 'error');
  }

  // Fake async submission simulation
  showToast('✅ Message sent successfully! I’ll get back to you soon.', 'success');
  contactForm.reset();
});

// === Parallax Floating Shapes ===
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  document.querySelectorAll('.shape').forEach((shape, i) => {
    const speed = 0.3 + (i * 0.1);
    shape.style.transform = `translateY(${scrolled * speed}px)`;
  });
});

// === Button Hover Micro-Animation ===
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'translateY(-3px) scale(1.03)';
    btn.style.transition = 'transform 0.2s ease';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translateY(0) scale(1)';
  });
});

// === Toast Notification ===
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(() => toast.classList.add('show'), 50);
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
  document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      const logo = tag.getAttribute('data-logo');
      tag.style.backgroundImage = `url(${logo})`;
      tag.style.backgroundRepeat = 'no-repeat';
      tag.style.backgroundPosition = 'center';
      tag.style.backgroundSize = '28px 28px';
      tag.style.color = 'transparent';
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.backgroundImage = '';
      tag.style.color = 'white';
    });
  });
 document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', () => {
      const logo = tag.getAttribute('data-logo');
      tag.style.backgroundImage = `url(${logo})`;
      tag.style.backgroundRepeat = 'no-repeat';
      tag.style.backgroundPosition = 'center';
      tag.style.backgroundSize = '28px 28px';
      tag.style.color = 'transparent';
    });
    tag.addEventListener('mouseleave', () => {
      tag.style.backgroundImage = '';
      tag.style.color = 'white';
    });
  });
  window.addEventListener('load', () => {
  document.querySelector('.title-name').classList.add('visible');
});
