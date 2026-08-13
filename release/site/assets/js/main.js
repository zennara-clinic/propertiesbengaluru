/* ==========================================================================
   Prestige Thanisandra — Khandare Realtors
   No framework, no jQuery. Anything not yet supplied is hidden rather than
   rendered as a broken placeholder.
   ========================================================================== */
(function () {
  'use strict';

  /* content is visible by default; only opt into the reveal when JS is running */
  document.documentElement.classList.add('js');

  /* ---------------------------------------------------------------------
     THE ONLY THINGS YOU NEED TO EDIT.
     Leave a value as an empty string and the UI that depends on it is
     removed from the page automatically — nothing renders half-filled.
     --------------------------------------------------------------------- */
  var CONFIG = {
    phone: '+91 86182 06969',     // display + tel link
    whatsapp: '918618206969',     // digits only, with country code
    leadEndpoint: '',             // CRM / form POST URL
    mapQuery: 'Thanisandra Main Road, Bengaluru, Karnataka',
    ga4: '',                      // G-XXXXXXXXXX
    adsConversionId: '',          // AW-XXXXXXXXX
    metaPixel: ''                 // numeric pixel id
  };

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ------------------------------------------------------------ tracking ---
     site_visit_booked and brochure_download stay DISTINCT. A booked visit and
     a brochure download are not worth the same and must not be counted alike. */
  function track(event, params) {
    var p = params || {};
    if (typeof window.gtag === 'function') window.gtag('event', event, p);
    if (typeof window.fbq === 'function') window.fbq('trackCustom', event, p);
    (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: event }, p));
  }

  /* --------------------------------------------------------- WhatsApp ---
     No number configured yet → remove the buttons instead of shipping a
     dead link. */
  (function () {
    var links = $$('[data-wa]');
    if (!CONFIG.whatsapp) { links.forEach(function (a) { a.remove(); }); return; }
    var href = 'https://wa.me/' + CONFIG.whatsapp +
      '?text=' + encodeURIComponent("Hi, I'd like details on Prestige Thanisandra.");
    links.forEach(function (a) { a.href = href; a.target = '_blank'; a.rel = 'noopener'; });
  })();

  /* ------------------------------------------------------------- phone ---
     Shown only once a number exists; no dead tel: link ships. */
  (function () {
    var links = $$('[data-phone]');
    if (!CONFIG.phone) { links.forEach(function (a) { a.remove(); }); return; }
    links.forEach(function (a) {
      a.href = 'tel:' + CONFIG.phone.replace(/[^\d+]/g, '');
      var t = $('[data-phone-text]', a); if (t) t.textContent = CONFIG.phone;
    });
  })();

  /* --------------------------------------------------------- footer year --- */
  var yearEl = $('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* --------------------------------------------------------- focus trap --- */
  function trap(container, onEscape) {
    function onKey(e) {
      if (e.key === 'Escape') { onEscape(); return; }
      if (e.key !== 'Tab') return;
      var f = $$('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled])', container)
                .filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
    container.addEventListener('keydown', onKey);
    return function () { container.removeEventListener('keydown', onKey); };
  }

  /* ------------------------------------------------------- mobile drawer --- */
  var drawer = $('#drawer'), burger = $('[data-drawer-open]');
  var untrapDrawer = null, drawerReturn = null;

  function openDrawer() {
    drawer.setAttribute('data-open', 'true');
    burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawerReturn = document.activeElement;
    var f = $('a,button', drawer); if (f) f.focus();
    untrapDrawer = trap(drawer, closeDrawer);
  }
  function closeDrawer() {
    drawer.setAttribute('data-open', 'false');
    burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (untrapDrawer) { untrapDrawer(); untrapDrawer = null; }
    if (drawerReturn) drawerReturn.focus();
  }
  if (burger && drawer) {
    burger.addEventListener('click', openDrawer);
    $('[data-drawer-close]').addEventListener('click', closeDrawer);
    $$('a', drawer).forEach(function (a) { a.addEventListener('click', closeDrawer); });
  }

  /* ---------------------------------------------------- enquiry dialog ---
     One form for the whole page. Every CTA opens it in place over a blurred
     page; the heading and button label follow whichever CTA was pressed. */
  var enq = $('#enquire');
  var untrapEnq = null, enqReturn = null;

  var ENQ_LABELS = {
    'brochure':    { title: 'Get the Brochure',      hint: 'Three details. It lands on WhatsApp in under a minute.', btn: 'Enquire Now' },
    'price sheet': { title: 'Get the Cost Sheet',    hint: 'Three details. Every figure itemised.',                  btn: 'Enquire Now' },
    'floor plans': { title: 'Get the Floor Plans',   hint: 'Three details. Plans sent straight to your phone.',      btn: 'Enquire Now' },
    'visit':       { title: 'Express Your Interest', hint: "Three details. We'll call to confirm today.",            btn: 'Enquire Now' }
  };

  function openEnquire(key) {
    if (!enq) return;
    var l = ENQ_LABELS[key] || ENQ_LABELS.visit;
    $('#enq-title').textContent = l.title;
    $('[data-enq-hint]').textContent = l.hint;
    $('[data-enq-submit]').textContent = l.btn;

    enq.setAttribute('data-open', 'true');
    document.body.classList.add('is-blurred');
    document.body.style.overflow = 'hidden';
    enqReturn = document.activeElement;
    var f = $('input', enq); if (f) f.focus();
    untrapEnq = trap(enq, closeEnquire);
    track('form_open', { form: 'site_visit_booked', doc: key || 'visit' });
  }

  function closeEnquire() {
    if (!enq) return;
    enq.setAttribute('data-open', 'false');
    document.body.classList.remove('is-blurred');
    document.body.style.overflow = '';
    if (untrapEnq) { untrapEnq(); untrapEnq = null; }
    if (enqReturn) enqReturn.focus();
  }

  if (enq) {
    $('[data-modal-close]', enq).addEventListener('click', closeEnquire);
    enq.addEventListener('click', function (e) { if (e.target === enq) closeEnquire(); });
    $$('a[href="#book"], a[href="#download"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        openEnquire(a.getAttribute('data-doc') || 'visit');
      });
    });
  }

  /* ------------------------------------------------------------ lazy map ---
     No iframe until the visitor asks for it. On a property page an eagerly
     loaded map is usually the single heaviest thing on the page. */
  var mapBtn = $('[data-map]');
  if (mapBtn) {
    mapBtn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.className = 'map-frame';
      f.loading = 'lazy';
      f.title = 'Map of Thanisandra Main Road, North Bangalore';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.allowFullscreen = true;
      f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(CONFIG.mapQuery) + '&output=embed';
      mapBtn.replaceWith(f);
      track('map_open', {});
    });
  }

  /* --------------------------------------------------------------- forms --- */
  function validate(form) {
    var ok = true, firstBad = null;
    $$('input,select', form).forEach(function (input) {
      var bad = false;
      if (input.type === 'checkbox') bad = input.required && !input.checked;
      else if (input.required && !input.value.trim()) bad = true;
      else if (input.value.trim() && !input.checkValidity()) bad = true;
      input.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) { ok = false; if (!firstBad) firstBad = input; }
    });
    if (firstBad) firstBad.focus();
    return ok;
  }

  $$('form[data-form]').forEach(function (form) {
    var panel = form.parentNode;
    var success = $('[data-success]', panel);
    var eventName = form.getAttribute('data-form');

    $$('input,select', form).forEach(function (input) {
      input.addEventListener('blur', function () {
        if (input.getAttribute('aria-invalid') === 'true') validate(form);
      });
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') input.setAttribute('aria-invalid', 'false');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!validate(form)) return;

      var btn = $('button[type=submit]', form);
      var original = btn.textContent;
      btn.disabled = true;
      btn.textContent = 'Sending…';

      var payload = {};
      new FormData(form).forEach(function (v, k) { payload[k] = v; });
      payload.source = form.id;

      function done() {
        /* the conversion fires on thank-you.html, so Ads and GA4 get a clean
           destination URL instead of a same-page event */
        try { sessionStorage.setItem('pt_lead', JSON.stringify({ e: eventName, n: payload.name || '' })); }
        catch (err) {}
        window.location.href = '/upcoming-projects-in-north-bangalore/prestige-avon-thanisandra/thank-you.html?t=' + encodeURIComponent(eventName);
      }

      if (CONFIG.leadEndpoint) {
        fetch(CONFIG.leadEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(done).catch(function () {
          btn.disabled = false;
          btn.textContent = original;
          alert("That didn't send. Please try again, or call us.");
        });
      } else {
        /* No endpoint wired yet — show the success state so the flow is testable. */
        setTimeout(done, 500);
      }
    });
  });


  /* ---------------------------------------------------- config slider ---
     Scroll-snap does the work; this only wires arrows, dots and keyboard,
     and keeps them in sync with whatever the user swipes to. */
  $$('[data-slider]').forEach(function (slider) {
    var track = $('[data-track]', slider);
    var dots  = $('[data-dots]', slider);
    var prev  = $('[data-prev]', slider);
    var next  = $('[data-next]', slider);
    var cards = $$('.cfg-card, .price-tile, .amen-tile', track);
    if (!cards.length) return;

    cards.forEach(function (card, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cfg-slider__dot';
      b.setAttribute('role', 'tab');
      var label = card.querySelector('.cfg-card__tag, .price-tile__badge, figcaption');
      b.setAttribute('aria-label', 'Show ' + (label ? label.textContent.trim() : 'item ' + (i + 1)));
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });

    function step() {
      return cards.length > 1 ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth;
    }
    function index() {
      return Math.round(track.scrollLeft / step());
    }
    function go(i) {
      track.scrollTo({ left: i * step(), behavior: 'smooth' });
    }
    function sync() {
      var i = index();
      var perView = Math.max(1, Math.round(track.clientWidth / step()));
      var last = Math.max(0, cards.length - perView);
      $$('.cfg-slider__dot', dots).forEach(function (d, n) {
        d.setAttribute('aria-selected', n === i ? 'true' : 'false');
      });
      prev.disabled = i <= 0;
      next.disabled = i >= last;
    }

    prev.addEventListener('click', function () { go(Math.max(0, index() - 1)); });
    next.addEventListener('click', function () { go(index() + 1); });
    track.addEventListener('scroll', function () {
      clearTimeout(track._t);
      track._t = setTimeout(sync, 90);
    }, { passive: true });
    track.setAttribute('tabindex', '0');
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index() + 1); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); go(Math.max(0, index() - 1)); }
    });
    window.addEventListener('resize', function () { clearTimeout(slider._r); slider._r = setTimeout(sync, 150); });
    sync();
  });


  /* ------------------------------------------------------ consent gate ---
     The submit stays disabled until consent is ticked. Clicking it while
     locked points the visitor at the checkbox rather than failing silently. */
  $$('form[data-form]').forEach(function (form) {
    var box  = $('.consent input[type=checkbox]', form);
    var btn  = $('[data-gated]', form);
    var hint = $('[data-consent-hint]', form);
    if (!box || !btn) return;

    function sync() {
      btn.disabled = !box.checked;
      if (box.checked && hint) { hint.hidden = true; box.removeAttribute('aria-invalid'); }
    }
    box.addEventListener('change', sync);
    sync();

    /* a disabled button emits no click, so catch it on the wrapper */
    (btn.parentNode || form).addEventListener('click', function (e) {
      if (!btn.disabled) return;
      var hitBtn = e.target === btn || (e.target.closest && e.target.closest('[data-gated]'));
      if (!hitBtn) return;
      if (hint) hint.hidden = false;
      box.setAttribute('aria-invalid', 'true');
      box.focus();
    }, true);
  });


  /* ------------------------------------------------------------- reveal ---
     Adds .is-in once, the first time an element scrolls into view. Anything
     already on screen at load is marked immediately so the hero never waits. */
  (function () {
    var targets = $$('[data-reveal], [data-reveal-group]');
    if (!targets.length) return;

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      targets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);          /* reveal once, then stop watching */
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  })();


  /* --------------------------------------------------------- coverflow ---
     Marks whichever frame is nearest the centre of the rail, so the centre
     one scales up and its neighbours sit back. Scroll, arrows, dots and
     keyboard all drive the same scrollTo. */
  $$('[data-cover]').forEach(function (root) {
    var track = $('[data-cover-track]', root);
    var dots  = $('[data-cover-dots]', root);
    var slides = $$('.cv', track);
    if (!slides.length) return;

    slides.forEach(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cover__dot';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-label', 'Show ' + (s.querySelector('figcaption') || {}).textContent);
      b.addEventListener('click', function () { go(i); });
      dots.appendChild(b);
    });

    function centreOf(el) { return el.offsetLeft + el.offsetWidth / 2; }
    function nearest() {
      var mid = track.scrollLeft + track.clientWidth / 2, best = 0, dist = Infinity;
      slides.forEach(function (s, i) {
        var d = Math.abs(centreOf(s) - mid);
        if (d < dist) { dist = d; best = i; }
      });
      return best;
    }
    function go(i) {
      i = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: centreOf(slides[i]) - track.clientWidth / 2, behavior: 'smooth' });
    }
    function sync() {
      var i = nearest();
      slides.forEach(function (s, n) { s.classList.toggle('is-mid', n === i); });
      $$('.cover__dot', dots).forEach(function (d, n) {
        d.setAttribute('aria-selected', n === i ? 'true' : 'false');
      });
    }

    $('[data-cover-prev]', root).addEventListener('click', function () { go(nearest() - 1); });
    $('[data-cover-next]', root).addEventListener('click', function () { go(nearest() + 1); });
    track.addEventListener('scroll', function () {
      clearTimeout(track._t); track._t = setTimeout(sync, 60);
    }, { passive: true });
    track.setAttribute('tabindex', '0');
    track.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(nearest() + 1); }
      if (e.key === 'ArrowLeft')  { e.preventDefault(); go(nearest() - 1); }
    });
    window.addEventListener('resize', function () {
      clearTimeout(root._r); root._r = setTimeout(sync, 150);
    });
    sync();
    /* start on the middle frame rather than the first */
    requestAnimationFrame(function () { go(Math.floor(slides.length / 2)); });
  });


  /* ------------------------------------------------------- thank-you ---
     Runs only on thank-you.html. Fires the conversion once, then greets by
     name if the form left one behind. */
  (function () {
    if (!/thank-you/.test(location.pathname)) return;
    var lead = {};
    try { lead = JSON.parse(sessionStorage.getItem('pt_lead') || '{}'); } catch (e) {}
    var q = new URLSearchParams(location.search).get('t');
    var event = lead.e || q || 'site_visit_booked';

    track(event, { page: 'thank_you' });
    track('lead', { page: 'thank_you', kind: event });

    if (lead.n) {
      var h = $('h1');
      if (h) h.innerHTML = '<span class="light">Thank you, ' +
        lead.n.replace(/[<>&"]/g, '').split(' ')[0] + ',</span><br>we have your details';
    }
    var lede = $('[data-ty-lede]');
    if (lede && event === 'brochure_download') {
      lede.textContent = "It's on its way. An advisor will call today to confirm and answer anything the document doesn't.";
    }
    try { sessionStorage.removeItem('pt_lead'); } catch (e) {}
  })();

  /* ------------------------------------------------------------ CTA clicks --- */
  $$('[data-cta]').forEach(function (el) {
    el.addEventListener('click', function () {
      track('cta_click', { cta: el.getAttribute('data-cta'), text: el.textContent.trim() });
    });
  });

  /* --------------------------------------------------------------- navspy --- */
  var navLinks = $$('.nav a[href^="#"]');
  var sections = navLinks
    .map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          a.setAttribute('aria-current', a.getAttribute('href') === '#' + entry.target.id ? 'true' : 'false');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
