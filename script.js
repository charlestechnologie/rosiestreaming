/* Rose Streaming - Vanilla JS */

// WhatsApp
const WHATSAPP_PHONE = '556596478653';
const WHATSAPP_API_BASE = `https://wa.me/${WHATSAPP_PHONE}`;

// Prix modifiables (exigence)
const prixProfil = "1000 HTG";
const prixCompte = "2500 HTG";

// Expose commander() for inline onclick
window.commander = function commander(offre) {
  const offreStr = offre || 'Offre Rose Streaming';
  const message = `Bonjour Rose Streaming, je souhaite commander l'offre : ${offreStr}`;
  const url = `${WHATSAPP_API_BASE}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener');
};

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function initPrices() {
  setText('prixProfil', prixProfil);
  setText('prixCompte', prixCompte);
}

function setActiveSlide(slideIndex, slides) {
  // Normalise
  const count = slides.length;
  const idx = (slideIndex + count) % count;

  const track = document.querySelector('[data-slider] .slider-track');
  if (!track) return;

  track.style.transform = `translateX(-${idx * 100}%)`;

  const dotsWrap = document.querySelector('[data-slider] .slider-dots');
  if (!dotsWrap) return;

  const dots = Array.from(dotsWrap.children);
  dots.forEach((d, i) => d.classList.toggle('is-active', i === idx));

  dotsWrap.dataset.active = String(idx);
}

function initSlider() {
  const slider = document.querySelector('[data-slider]');
  if (!slider) return;

  const track = slider.querySelector('.slider-track');
  const slides = Array.from(slider.querySelectorAll('.slide'));
  const btnPrev = slider.querySelector('[data-prev]');
  const btnNext = slider.querySelector('[data-next]');
  const dotsWrap = slider.querySelector('.slider-dots');

  if (!track || slides.length === 0) return;

  // Build dots
  if (dotsWrap && dotsWrap.children.length === 0) {
    for (let i = 0; i < slides.length; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'slider-dot';
      dot.setAttribute('aria-label', `Aller au témoignage ${i + 1}`);
      dot.addEventListener('click', () => setActiveSlide(i, slides));
      dotsWrap.appendChild(dot);
    }
  }

  let index = 0;
  setActiveSlide(index, slides);

  const goPrev = () => {
    index -= 1;
    setActiveSlide(index, slides);
  };
  const goNext = () => {
    index += 1;
    setActiveSlide(index, slides);
  };

  btnPrev?.addEventListener('click', () => goPrev());
  btnNext?.addEventListener('click', () => goNext());

  let timer = window.setInterval(() => {
    goNext();
  }, 5000);

  // Pause on hover for better UX
  slider.addEventListener('mouseenter', () => window.clearInterval(timer));
  slider.addEventListener('mouseleave', () => {
    window.clearInterval(timer);
    timer = window.setInterval(() => goNext(), 5000);
  });
}

function initAccordion() {
  const acc = document.querySelector('[data-accordion]');
  if (!acc) return;

  const items = Array.from(acc.querySelectorAll('.acc-item'));
  items.forEach((item) => {
    const btn = item.querySelector('.acc-btn');
    const panel = item.querySelector('.acc-panel');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';
      items.forEach((other) => {
        if (other === item) return;
        other.setAttribute('data-open', 'false');
        const otherBtn = other.querySelector('.acc-btn');
        const otherPanel = other.querySelector('.acc-panel');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.setAttribute('aria-hidden', 'true');
      });

      item.setAttribute('data-open', String(!isOpen));
      btn.setAttribute('aria-expanded', String(!isOpen));
      panel.setAttribute('aria-hidden', String(isOpen));
    });
  });
}

function initMobileMenu() {
  const toggle = document.querySelector('.nav-toggle');
  const list = document.getElementById('menuMobile');
  if (!toggle || !list) return;

  const setOpen = (open) => {
    list.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => {
    const isOpen = list.classList.contains('is-open');
    setOpen(!isOpen);
  });

  // Close on link click
  list.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => setOpen(false));
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  // Close if clicked outside
  document.addEventListener('click', (e) => {
    if (!list.classList.contains('is-open')) return;
    const target = e.target;
    if (toggle.contains(target) || list.contains(target)) return;
    setOpen(false);
  });
}

function initBackToTop() {
  // Simple: the link exists already (#top). Add smooth show/hide if desired.
}

function initRevealOnScroll() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!('IntersectionObserver' in window) || els.length === 0) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => io.observe(el));
}

function initContactFormWhatsApp() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const nom = document.getElementById('nom');
  const telephone = document.getElementById('telephone');
  const email = document.getElementById('email');
  const offre = document.getElementById('offre');
  const message = document.getElementById('message');

  const errors = {
    nom: document.querySelector('[data-error-for="nom"]'),
    telephone: document.querySelector('[data-error-for="telephone"]'),
    email: document.querySelector('[data-error-for="email"]'),
    message: document.querySelector('[data-error-for="message"]'),
  };

  function showErr(field, text) {
    const el = errors[field];
    if (!el) return;
    el.textContent = text || '';
  }

  function clearErr() {
    showErr('nom', '');
    showErr('telephone', '');
    showErr('email', '');
    showErr('message', '');
  }

  function basicEmailOk(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim());
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErr();

    const nomVal = nom.value.trim();
    const telVal = telephone.value.trim();
    const emailVal = email.value.trim();
    const offreVal = offre.value;
    const msgVal = message.value.trim();

    let ok = true;
    if (!nomVal) {
      showErr('nom', 'Veuillez saisir votre nom.');
      ok = false;
    }
    if (!telVal) {
      showErr('telephone', 'Veuillez saisir votre téléphone.');
      ok = false;
    }
    if (!emailVal || !basicEmailOk(emailVal)) {
      showErr('email', 'Veuillez saisir un email valide.');
      ok = false;
    }
    if (!msgVal) {
      showErr('message', 'Veuillez ajouter un message.');
      ok = false;
    }

    if (!ok) return;

    const texte = `Bonjour Rose Streaming,\n\nJe souhaite commander une offre.\n\nNom : ${nomVal}\nTéléphone : ${telVal}\nEmail : ${emailVal}\n\nOffre choisie : ${offreVal}\n\nMessage :\n${msgVal}\n\nMerci.`;

    const url = `${WHATSAPP_API_BASE}?text=${encodeURIComponent(texte)}`;
    window.open(url, '_blank', 'noopener');

    const toast = form.querySelector('.form-toast');
    if (toast) toast.textContent = 'WhatsApp va s’ouvrir avec votre demande…';
    form.reset();
  });
}

function initCommanderButtons() {
  // Buttons with data-cta-offre
  document.querySelectorAll('[data-cta-offre]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const offre = btn.getAttribute('data-cta-offre') || 'Offre Rose Streaming';
      commander(offre);
    });
  });

  document.querySelectorAll('[data-cta="Commander Maintenant"]').forEach((btn) => {
    btn.addEventListener('click', () => commander('Offres Rose Streaming'));
  });
}

function init() {
  initPrices();
  initMobileMenu();
  initAccordion();
  initSlider();
  initContactFormWhatsApp();
  initCommanderButtons();
  initRevealOnScroll();
  initBackToTop();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

