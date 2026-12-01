// ICEDFLX Shared Interactive Behaviors
(function () {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];

  // 1. Hydrate all [data-i] image elements from window.I
  window.hydrateImages = function (root = document) {
    if (!window.I) return;
    root.querySelectorAll('[data-i]').forEach(el => {
      const key = el.dataset.i;
      if (window.I[key]) el.src = window.I[key];
    });
  };
  window.hydrateImages();

  // 2. Intersection Observer for scroll reveals & stats counters
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('on');
          if (entry.target.dataset.cnt) {
            animateCounter(entry.target);
          }
        }
      });
    },
    { threshold: 0.15 }
  );

  $$('.rv, .ph').forEach(el => observer.observe(el));

  function animateCounter(container) {
    container.querySelectorAll('[data-n]').forEach(badge => {
      if (badge.done) return;
      badge.done = 1;
      const targetNum = +badge.dataset.n;
      const startTime = performance.now();

      (function step(currentTime) {
        const progress = Math.min((currentTime - startTime) / 1600, 1);
        badge.textContent = Math.round(targetNum * (1 - Math.pow(1 - progress, 3)));
        if (progress < 1) requestAnimationFrame(step);
      })(startTime);
    });
  }

  $$('.stats').forEach(st => {
    st.dataset.cnt = 1;
    observer.observe(st);
  });

  // 3. Radial spotlight cursor follower
  const cursor = $('#cur');
  if (cursor) {
    addEventListener('pointermove', event => {
      cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
    });
  }

  // 4. 3D Card tilt physics (re-usable for dynamic grids)
  window.bindCardTilt = function (root = document) {
    root.querySelectorAll('.card').forEach(card => {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = '1';
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--ry', ((event.clientX - rect.left) / rect.width - 0.5) * 12 + 'deg');
        card.style.setProperty('--rx', ((event.clientY - rect.top) / rect.height - 0.5) * -12 + 'deg');
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0');
        card.style.setProperty('--ry', '0');
      });
    });
  };
  window.bindCardTilt();

  // 5. Procedural SVG chain link generator (if #chain exists)
  const chainEl = $('#chain');
  if (chainEl) {
    let chainMarkup = '';
    for (let i = 0; i < 17; i++) {
      const t = i / 16;
      const x = 20 + t * 480;
      const y = 14 + Math.sin(t * Math.PI) * 110;
      const angle = Math.cos(t * Math.PI) * -38;
      const rot = i % 2 ? angle + 90 : angle;
      chainMarkup += `<rect x="${x - 17}" y="${y - 10}" width="34" height="20" rx="10" fill="none" stroke="url(#ig)" stroke-width="5" transform="rotate(${rot} ${x} ${y})"/>`;
    }
    chainEl.innerHTML = chainMarkup;
  }

  // 6. Enquiry & Bespoke Commission Modal Handler
  const modal = $('#enquiry-modal');
  const modalClose = $('#modal-close');
  const modalDone = $('#modal-done-btn');
  const enquiryForm = $('#enquiry-form');
  const formView = $('#modal-form-view');
  const successView = $('#modal-success-view');

  window.openEnquiryModal = function (e, opts = {}) {
    if (e) e.preventDefault();
    if (!modal) return;
    if (formView && successView) {
      formView.style.display = 'block';
      successView.style.display = 'none';
    }

    // Optional pre-fill from product detail or button attributes
    const trigger = e && e.currentTarget ? e.currentTarget : null;
    const piecePref = opts.piece || (trigger && trigger.dataset.piece) || '';
    const stonePref = opts.stone || (trigger && trigger.dataset.stone) || '';
    const notesPref = opts.notes || (trigger && trigger.dataset.notes) || '';

    if (piecePref && enquiryForm) {
      const radios = enquiryForm.querySelectorAll('input[name="piece_type"]');
      radios.forEach(r => {
        if (r.value.toLowerCase().includes(piecePref.toLowerCase()) || piecePref.toLowerCase().includes(r.value.toLowerCase())) {
          r.checked = true;
        }
      });
    }
    if (stonePref && $('#stone-pref')) {
      const sel = $('#stone-pref');
      for (const opt of sel.options) {
        if (opt.value.toLowerCase().includes(stonePref.toLowerCase())) {
          opt.selected = true;
          break;
        }
      }
    }
    if (notesPref && $('#piece-notes')) {
      $('#piece-notes').value = notesPref;
    }

    modal.showModal();
    document.body.style.overflow = 'hidden';
  };

  function closeEnquiryModal() {
    if (!modal) return;
    modal.close();
    document.body.style.overflow = '';
  }

  $$('a[href="#end"], a[href^="mailto:"], .open-modal-btn').forEach(btn => {
    btn.addEventListener('click', window.openEnquiryModal);
  });

  if (modalClose) modalClose.addEventListener('click', closeEnquiryModal);
  if (modalDone) modalDone.addEventListener('click', closeEnquiryModal);

  if (modal) {
    modal.addEventListener('click', event => {
      const rect = modal.getBoundingClientRect();
      const isInDialog =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!isInDialog) closeEnquiryModal();
    });

    modal.addEventListener('cancel', () => {
      document.body.style.overflow = '';
    });
  }

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', event => {
      event.preventDefault();
      if (formView && successView) {
        formView.style.display = 'none';
        successView.style.display = 'block';
      }
      enquiryForm.reset();
    });
  }
})();
