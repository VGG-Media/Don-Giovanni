/* =============================================
   DON GIOVANNI LEIPZIG – MAIN JAVASCRIPT
   ============================================= */

(function () {
  'use strict';

  /* ===== HEADER SCROLL EFFECT ===== */
  const header = document.getElementById('header');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    const scrollY = window.scrollY;
    header.classList.toggle('scrolled', scrollY > 50);
    backToTop.classList.toggle('visible', scrollY > 400);
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  /* ===== BACK TO TOP ===== */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ===== MOBILE NAV ===== */
  const burger = document.getElementById('navBurger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = navMenu ? navMenu.querySelectorAll('.nav__link, .nav__cta') : [];

  function closeNav() {
    burger.classList.remove('open');
    navMenu.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (burger && navMenu) {
    burger.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      burger.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    navLinks.forEach(link => link.addEventListener('click', closeNav));
  }

  /* ===== HERO IMAGE LOAD ANIMATION ===== */
  const hero = document.querySelector('.hero');
  const heroImg = hero ? hero.querySelector('.hero__img') : null;

  if (heroImg) {
    const trigger = () => hero.classList.add('loaded');
    if (heroImg.complete) {
      trigger();
    } else {
      heroImg.addEventListener('load', trigger);
    }
  }

  /* ===== MENU TABS ===== */
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      const panel = document.getElementById('tab-' + target);
      if (panel) panel.classList.add('active');
    });
  });

  /* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ===== INTERSECTION OBSERVER FOR AOS ===== */
  const aosElements = document.querySelectorAll('[data-aos]');

  if ('IntersectionObserver' in window && aosElements.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    aosElements.forEach(el => observer.observe(el));
  } else {
    // Fallback: show all immediately
    aosElements.forEach(el => el.classList.add('aos-animate'));
  }

  /* ===== RESERVIERUNG FORM ===== */
  const form = document.getElementById('reservierungForm');
  const formSuccess = document.getElementById('formSuccess');

  // Set min date to today
  const datumInput = document.getElementById('datum');
  if (datumInput) {
    const today = new Date().toISOString().split('T')[0];
    datumInput.setAttribute('min', today);
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Basic validation
      const required = form.querySelectorAll('[required]');
      let valid = true;

      required.forEach(field => {
        field.classList.remove('error');
        if (!field.value.trim()) {
          field.classList.add('error');
          valid = false;
        }
      });

      if (!valid) {
        const firstError = form.querySelector('.error');
        if (firstError) firstError.focus();
        return;
      }

      // Compose mailto link as fallback
      const vorname   = document.getElementById('vorname')?.value || '';
      const nachname  = document.getElementById('nachname')?.value || '';
      const telefon   = document.getElementById('telefon')?.value || '';
      const email     = document.getElementById('email')?.value || '';
      const datum     = document.getElementById('datum')?.value || '';
      const uhrzeit   = document.getElementById('uhrzeit')?.value || '';
      const personen  = document.getElementById('personen')?.value || '';
      const anlass    = document.getElementById('anlass')?.value || 'Kein besonderer Anlass';
      const nachricht = document.getElementById('nachricht')?.value || '';

      const subject = encodeURIComponent(`Reservierungsanfrage: ${vorname} ${nachname} – ${datum}`);
      const body = encodeURIComponent(
        `Neue Reservierungsanfrage:\n\n` +
        `Name: ${vorname} ${nachname}\n` +
        `Telefon: ${telefon}\n` +
        `E-Mail: ${email}\n` +
        `Datum: ${datum}\n` +
        `Uhrzeit: ${uhrzeit}\n` +
        `Personen: ${personen}\n` +
        `Anlass: ${anlass}\n\n` +
        `Nachricht:\n${nachricht}`
      );

      // Open mailto
      window.location.href = `mailto:mail@don-giovanni-leipzig.de?subject=${subject}&body=${body}`;

      // Show success message
      form.reset();
      if (formSuccess) {
        formSuccess.classList.add('show');
        setTimeout(() => formSuccess.classList.remove('show'), 8000);
      }
    });

    // Live validation styling
    form.querySelectorAll('[required]').forEach(field => {
      field.addEventListener('input', () => field.classList.remove('error'));
    });
  }

  /* ===== GALLERY LIGHTBOX (simple) ===== */
  const galItems = document.querySelectorAll('.galerie__item');

  if (galItems.length) {
    // Create lightbox elements
    const overlay = document.createElement('div');
    overlay.className = 'lightbox-overlay';
    overlay.innerHTML = `
      <button class="lightbox-close" aria-label="Schließen">
        <i class="fa-solid fa-xmark"></i>
      </button>
      <div class="lightbox-inner">
        <button class="lightbox-prev" aria-label="Vorheriges Bild">
          <i class="fa-solid fa-chevron-left"></i>
        </button>
        <img class="lightbox-img" src="" alt="">
        <button class="lightbox-next" aria-label="Nächstes Bild">
          <i class="fa-solid fa-chevron-right"></i>
        </button>
      </div>
      <p class="lightbox-caption"></p>
    `;

    // Add lightbox styles
    const style = document.createElement('style');
    style.textContent = `
      .lightbox-overlay {
        position: fixed; inset: 0; z-index: 9000;
        background: rgba(10,10,10,0.95);
        display: flex; flex-direction: column;
        align-items: center; justify-content: center;
        opacity: 0; pointer-events: none;
        transition: opacity 0.3s ease;
        padding: 2rem;
      }
      .lightbox-overlay.open { opacity: 1; pointer-events: all; }
      .lightbox-inner {
        display: flex; align-items: center; gap: 1.5rem;
        max-width: 1000px; width: 100%;
      }
      .lightbox-img {
        max-height: 75vh; max-width: calc(100% - 6rem);
        object-fit: contain; border-radius: 4px;
        flex: 1;
      }
      .lightbox-close {
        position: absolute; top: 1.5rem; right: 1.5rem;
        width: 44px; height: 44px; border-radius: 50%;
        background: rgba(255,255,255,0.1); border: none;
        color: #fff; font-size: 1.25rem; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        transition: background 0.2s;
      }
      .lightbox-close:hover { background: rgba(255,255,255,0.2); }
      .lightbox-prev, .lightbox-next {
        width: 44px; height: 44px; border-radius: 50%;
        background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2);
        color: #fff; font-size: 1rem; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        transition: background 0.2s; flex-shrink: 0;
      }
      .lightbox-prev:hover, .lightbox-next:hover { background: rgba(200,164,94,0.4); }
      .lightbox-caption {
        color: rgba(255,255,255,0.6); font-size: 0.9rem;
        margin-top: 1rem; font-style: italic;
      }
      .error { border-color: #c0392b !important; }
    `;
    document.head.appendChild(style);
    document.body.appendChild(overlay);

    const lbImg     = overlay.querySelector('.lightbox-img');
    const lbCaption = overlay.querySelector('.lightbox-caption');
    let currentIndex = 0;
    const images = [];

    galItems.forEach((item, i) => {
      const img     = item.querySelector('img');
      const caption = item.querySelector('.galerie__caption');
      if (img) {
        images.push({ src: img.src, alt: img.alt, caption: caption ? caption.textContent : '' });
        item.addEventListener('click', () => openLightbox(i));
        item.style.cursor = 'pointer';
      }
    });

    function openLightbox(index) {
      currentIndex = index;
      updateLightbox();
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    function updateLightbox() {
      const item = images[currentIndex];
      if (item) {
        lbImg.src = item.src;
        lbImg.alt = item.alt;
        lbCaption.textContent = item.caption;
      }
    }

    overlay.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
    overlay.querySelector('.lightbox-prev').addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + images.length) % images.length;
      updateLightbox();
    });
    overlay.querySelector('.lightbox-next').addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % images.length;
      updateLightbox();
    });

    overlay.addEventListener('click', e => {
      if (e.target === overlay) closeLightbox();
    });

    document.addEventListener('keydown', e => {
      if (!overlay.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        updateLightbox();
      }
      if (e.key === 'ArrowRight') {
        currentIndex = (currentIndex + 1) % images.length;
        updateLightbox();
      }
    });
  }

  /* ===== ACTIVE NAV HIGHLIGHTING ===== */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top    = section.offsetTop;
      const height = section.offsetHeight;
      const id     = section.getAttribute('id');
      const link   = document.querySelector(`.nav__link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // Add active nav style
  const activeStyle = document.createElement('style');
  activeStyle.textContent = `.nav__link.active { color: var(--verde) !important; }
    .nav__link.active::after { width: 100% !important; }`;
  document.head.appendChild(activeStyle);

  /* ===== LAZY LOADING ENHANCEMENT ===== */
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading supported
  } else {
    // Fallback for older browsers
    const lazyImgs = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
      const imgObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            imgObserver.unobserve(img);
          }
        });
      });
      lazyImgs.forEach(img => imgObserver.observe(img));
    }
  }

  /* ===== INIT ===== */
  onScroll();
  updateActiveNav();

})();
