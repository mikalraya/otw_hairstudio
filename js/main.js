/* ==========================================================================
   OTW HAIRSTUDIO, interaksi dan animasi (vanilla JS, tanpa library)
   ========================================================================== */
(function () {
  'use strict';

  /* Data toko: ubah di sini kalau jam buka atau nomor berubah */
  var SHOP = {
    whatsapp: '6289510259229',
    openMinute: 9 * 60,   // 09.00
    closeMinute: 21 * 60, // 21.00
    slotMinutes: 30,
    timeZone: 'Asia/Jakarta'
  };

  var doc = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var mq = function (q) { return window.matchMedia(q); };

  var reduceMotion = mq('(prefers-reduced-motion: reduce)').matches;
  var finePointer = mq('(hover: hover) and (pointer: fine)').matches;

  /* ------------------------------------------------------------------
     Waktu (WIB)
     ------------------------------------------------------------------ */
  function jakartaMinutes() {
    var parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: SHOP.timeZone, hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var h = 0, m = 0;
    parts.forEach(function (p) {
      if (p.type === 'hour') h = parseInt(p.value, 10) % 24;
      if (p.type === 'minute') m = parseInt(p.value, 10);
    });
    return h * 60 + m;
  }
  function jakartaDateISO() {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: SHOP.timeZone, year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
  }
  function fmtTime(min) {
    var h = Math.floor(min / 60), m = min % 60;
    return (h < 10 ? '0' : '') + h + '.' + (m < 10 ? '0' : '') + m;
  }

  /* ------------------------------------------------------------------
     Bahasa (ID / EN)
     Teks halaman: Indonesia di index.html, Inggris di js/i18n.js.
     TEXT di bawah berisi teks yang dibuat lewat JavaScript, dalam dua bahasa.
     ------------------------------------------------------------------ */
  var TEXT = {
    id: {
      menu: 'Menu',
      close: 'Tutup',
      closingSoon: 'Tutup sebentar lagi, pukul {t} WIB',
      closingSoonShort: 'Tutup sebentar lagi',
      openNow: 'Sedang buka, tutup pukul {t} WIB',
      openNowShort: 'Sedang buka sekarang',
      closedNow: 'Sedang tutup, buka pukul {t} WIB',
      closedNowShort: 'Sedang tutup sekarang',
      enlarge: 'Perbesar foto: {c}',
      bookWith: 'Booking dengan {n}',
      copy: 'Salin alamat',
      copied: 'Tersalin',
      copyDone: 'Alamat tersalin. Tempel di aplikasi peta atau chat.',
      copyFail: 'Gagal menyalin otomatis. Alamat: {a}',
      errName: 'Isi nama kamu dulu (minimal 2 huruf).',
      errService: 'Pilih layanan yang kamu mau.',
      errDate: 'Pilih tanggal datang.',
      errPast: 'Tanggal sudah lewat. Pilih hari ini atau setelahnya.',
      errTime: 'Pilih jam datang.',
      errCountOne: 'Ada 1 isian yang perlu dilengkapi.',
      errCount: 'Ada {n} isian yang perlu dilengkapi.',
      sent: 'WhatsApp dibuka di tab baru. Tekan kirim di sana untuk menyelesaikan booking. Tidak terbuka? ',
      openWa: 'Buka WhatsApp',
      // Isi pesan WhatsApp dari form booking
      dateLocale: 'id-ID',
      waHello: 'Halo OTW Hairstudio, saya mau booking.',
      waName: 'Nama',
      waService: 'Layanan',
      waBarber: 'Kapster',
      waAnyBarber: 'siapa saja yang kosong',
      waDate: 'Tanggal',
      waTime: 'Jam',
      waNote: 'Catatan',
      waAsk: 'Apakah jam tersebut masih tersedia?'
    },
    en: {
      menu: 'Menu',
      close: 'Close',
      closingSoon: 'Closing soon, at {t} WIB',
      closingSoonShort: 'Closing soon',
      openNow: 'Open now, closes at {t} WIB',
      openNowShort: 'Open now',
      closedNow: 'Closed now, opens at {t} WIB',
      closedNowShort: 'Closed now',
      enlarge: 'Enlarge photo: {c}',
      bookWith: 'Book with {n}',
      copy: 'Copy address',
      copied: 'Copied',
      copyDone: 'Address copied. Paste it into a maps app or a chat.',
      copyFail: 'Could not copy automatically. Address: {a}',
      errName: 'Enter your name first (at least 2 letters).',
      errService: 'Choose the service you want.',
      errDate: 'Choose the day you will come in.',
      errPast: 'That date has passed. Choose today or a later date.',
      errTime: 'Choose the time you will come in.',
      errCountOne: '1 field still needs to be filled in.',
      errCount: '{n} fields still need to be filled in.',
      sent: 'WhatsApp opened in a new tab. Press send there to finish your booking. Did not open? ',
      openWa: 'Open WhatsApp',
      dateLocale: 'en-GB',
      waHello: 'Hi OTW Hairstudio, I would like to book.',
      waName: 'Name',
      waService: 'Service',
      waBarber: 'Barber',
      waAnyBarber: 'whoever is free',
      waDate: 'Date',
      waTime: 'Time',
      waNote: 'Notes',
      waAsk: 'Is that time still available?'
    }
  };

  var lang = 'id';
  var langHooks = [];
  var wordsSplit = false;

  // t('openNow', { t: '21.00' }) -> teks dalam bahasa yang sedang dipakai
  function t(key, vars) {
    var s = TEXT[lang][key];
    if (s == null) s = TEXT.id[key];
    if (s == null) return key;
    return vars ? s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; }) : s;
  }
  // Dipanggil setiap kali bahasa diganti
  function onLang(fn) { langHooks.push(fn); }

  var LANG_KEY = 'otw-lang';
  var I18N_ATTRS = {
    alt: 'alt', label: 'aria-label', placeholder: 'placeholder',
    title: 'title', href: 'href', caption: 'data-caption', content: 'content'
  };

  function initLang() {
    var box = $('#lang');
    var dict = window.OTW_I18N && window.OTW_I18N.en;
    if (!box) return;
    if (!dict) { box.hidden = true; return; }
    var buttons = $$('.lang__btn', box);

    // Simpan teks Indonesia asli, sebelum judul dipecah per kata untuk animasi
    var texts = $$('[data-i18n]').map(function (el) {
      return { el: el, key: el.getAttribute('data-i18n'), id: el.innerHTML };
    });
    var attrs = [];
    Object.keys(I18N_ATTRS).forEach(function (k) {
      $$('[data-i18n-' + k + ']').forEach(function (el) {
        var name = I18N_ATTRS[k];
        attrs.push({ el: el, name: name, key: el.getAttribute('data-i18n-' + k), id: el.getAttribute(name) });
      });
    });

    function pick(item, next) {
      return next === 'en' && dict[item.key] != null ? dict[item.key] : item.id;
    }
    function markButtons(next) {
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === next)); });
    }
    function apply(next) {
      lang = next;
      doc.lang = next;
      texts.forEach(function (item) {
        item.el.innerHTML = pick(item, next);
        if (wordsSplit && item.el.hasAttribute('data-split')) splitWords(item.el);
      });
      attrs.forEach(function (item) { item.el.setAttribute(item.name, pick(item, next)); });
      markButtons(next);
      langHooks.forEach(function (fn) { fn(); });
    }

    // Jaga posisi baca: elemen yang ada di bawah header tetap di tempat yang sama
    // walaupun panjang teks berubah
    function keepPlace(fn) {
      var el = window.scrollY > 0 ? document.elementFromPoint(window.innerWidth / 2, header.offsetHeight + 8) : null;
      if (el) el = el.closest('[data-i18n]') || el;
      var before = el ? el.getBoundingClientRect().top : 0;
      fn();
      if (!el || !el.isConnected) return;
      var diff = el.getBoundingClientRect().top - before;
      if (Math.abs(diff) > 1) window.scrollTo({ top: window.scrollY + diff, behavior: 'instant' });
    }
    function swap(next) {
      if (next === lang) return;
      keepPlace(function () { apply(next); });
      setupLayout();
    }

    var target = 'id';
    var timer = 0;
    function setLang(next) {
      target = next;
      markButtons(next);
      try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* mode privat */ }
      if (reduceMotion) { swap(next); return; }
      clearTimeout(timer);
      doc.classList.remove('lang-in');
      doc.classList.add('lang-out');
      timer = setTimeout(function () {
        swap(target);
        doc.classList.remove('lang-out');
        doc.classList.add('lang-in');
        timer = setTimeout(function () { doc.classList.remove('lang-in'); }, 400);
      }, 220);
    }

    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* mode privat */ }
    if (saved === 'en') { apply('en'); target = 'en'; }

    buttons.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.dataset.lang !== target) setLang(b.dataset.lang);
      });
    });
  }

  /* ------------------------------------------------------------------
     1. Intro pintu kaca
     ------------------------------------------------------------------ */
  function initIntro() {
    var intro = $('#intro');
    if (!intro || !doc.classList.contains('is-intro')) {
      doc.classList.add('is-ready');
      return;
    }

    window.scrollTo(0, 0);
    // Beberapa browser memulihkan posisi scroll setelah semua gambar selesai dimuat
    window.addEventListener('load', function () {
      if (doc.classList.contains('is-intro')) window.scrollTo(0, 0);
    });

    var scene = $('#intro-scene');
    var doorway = $('#intro-doorway');
    var timers = [];
    var finished = false;
    var at = function (ms, fn) { timers.push(setTimeout(fn, ms)); };

    // Kamera "masuk" lewat pintu: pusat kusen dibawa ke tengah layar lalu diperbesar
    function zoomIntoDoor() {
      var d = doorway.getBoundingClientRect();
      var s = scene.getBoundingClientRect();
      var cx = d.left + d.width / 2;
      var cy = d.top + d.height / 2;
      var scale = Math.max(window.innerWidth / d.width, window.innerHeight / d.height) * 1.15;
      scene.style.transformOrigin = (cx - s.left) + 'px ' + (cy - s.top) + 'px';
      scene.style.transform = 'translate(' + (window.innerWidth / 2 - cx) + 'px,' + (window.innerHeight / 2 - cy) + 'px) scale(' + scale + ')';
    }

    function end() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      document.removeEventListener('keydown', onKey);
      intro.classList.add('is-fade');
      doc.classList.add('is-ready');
      setTimeout(function () {
        doc.classList.remove('is-intro');
        doc.classList.add('intro-done');
        onScroll();
      }, 650);
    }
    function onKey(e) { if (e.key === 'Escape') end(); }

    document.addEventListener('keydown', onKey); // Esc tetap bisa melewati intro

    function start() {
      at(250, function () { intro.classList.add('is-lit'); });   // papan nama menyala
      at(1200, function () { intro.classList.add('is-flip'); }); // CLOSED jadi OPEN
      at(2100, function () { intro.classList.add('is-open'); }); // pintu terbuka
      at(2850, function () {                                      // masuk ke dalam
        zoomIntoDoor();
        doc.classList.add('is-ready'); // judul hero mulai muncul di balik pintu
      });
      at(3650, end);
    }

    // Tunggu font (maksimal 1.2 detik) supaya tulisan papan nama tidak berganti di tengah animasi
    var fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, new Promise(function (r) { setTimeout(r, 1200); })]).then(start);
  }

  /* ------------------------------------------------------------------
     2. Pecah judul per kata untuk animasi masuk
     ------------------------------------------------------------------ */
  function splitWords(el) {
    var w = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
            var outer = document.createElement('span');
            var inner = document.createElement('span');
            outer.className = 'split-word';
            inner.textContent = part;
            inner.style.setProperty('--w', w++);
            outer.appendChild(inner);
            frag.appendChild(outer);
          });
          child.parentNode.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          walk(child);
        }
      });
    })(el);
  }

  /* ------------------------------------------------------------------
     3. Reveal saat elemen masuk layar
     ------------------------------------------------------------------ */
  function initReveal() {
    $$('[data-split]').forEach(splitWords);
    wordsSplit = true;

    // Jeda bertingkat untuk elemen bersaudara (mis. daftar layanan)
    $$('.services__list > [data-reveal]').forEach(function (el, i) {
      el.style.setProperty('--d', (i % 3) * 90 + 'ms');
    });
    $$('.board .price__dots').forEach(function (el, i) { el.style.setProperty('--i', i); });

    var targets = $$('[data-reveal], [data-clip], [data-split]');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      targets.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.1 });
    targets.forEach(function (el) { io.observe(el); });
  }

  // Kolase foto di Tentang: terbuka saat masuk layar, menutup lagi saat keluar.
  // Batas 25% supaya animasi menutup masih terlihat sebelum foto hilang dari layar.
  function initCollage() {
    var items = $$('[data-collage]');
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        entry.target.classList.toggle('is-in', entry.isIntersecting && entry.intersectionRatio >= 0.24);
      });
    }, { rootMargin: '-6% 0px -6% 0px', threshold: [0, 0.25] });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------
     4. Header, scrollspy, menu mobile
     ------------------------------------------------------------------ */
  var header = $('#header');
  var themedSections = $$('[data-header]');
  var navLinks = $$('.nav__link');
  var navTargets = navLinks.map(function (a) { return $(a.getAttribute('href')); });
  var lastY = window.scrollY;

  function updateHeader(y, vh) {
    header.classList.toggle('is-scrolled', y > 24);

    var delta = y - lastY;
    if (!doc.classList.contains('menu-open') && Math.abs(delta) > 6) {
      header.classList.toggle('is-hidden', delta > 0 && y > 480);
      lastY = y;
    }

    // Warna header mengikuti section di bawahnya (terang atau gelap)
    var probe = header.offsetHeight / 2;
    var light = false;
    for (var i = 0; i < themedSections.length; i++) {
      var r = themedSections[i].getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) { light = themedSections[i].dataset.header === 'light'; break; }
    }
    header.classList.toggle('is-light', light);

    // Tandai menu aktif
    var line = vh * 0.4;
    navLinks.forEach(function (link, i) {
      var t = navTargets[i];
      if (!t) return;
      var rr = t.getBoundingClientRect();
      var active = rr.top <= line && rr.bottom > line;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }

  function initMenu() {
    var btn = $('#menu-toggle');
    var menu = $('#mobile-menu');
    var label = $('.menu-toggle__label', btn);
    var outside = [$('#main'), $('footer'), $('.skip-link')];
    var open = false;

    $$('a', menu).forEach(function (a, i) { a.style.setProperty('--i', i); });

    function setOpen(value, returnFocus) {
      open = value;
      btn.setAttribute('aria-expanded', String(value));
      label.textContent = value ? t('close') : t('menu');
      doc.classList.toggle('menu-open', value);
      outside.forEach(function (el) { if (el) el.inert = value; });
      if (value) {
        menu.hidden = false;
        header.classList.remove('is-hidden');
        requestAnimationFrame(function () {
          requestAnimationFrame(function () { menu.classList.add('is-open'); });
        });
        setTimeout(function () { var a = $('a', menu); if (a) a.focus({ preventScroll: true }); }, 120);
      } else {
        menu.classList.remove('is-open');
        setTimeout(function () { if (!open) menu.hidden = true; }, reduceMotion ? 0 : 700);
        if (returnFocus) btn.focus();
      }
    }

    btn.addEventListener('click', function () { setOpen(!open, false); });
    onLang(function () { label.textContent = open ? t('close') : t('menu'); });
    menu.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false, false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && open) setOpen(false, true);
    });
    mq('(min-width: 961px)').addEventListener('change', function (e) {
      if (e.matches && open) setOpen(false, false);
    });
  }

  /* ------------------------------------------------------------------
     5. Marquee: berjalan terus sendiri, makin cepat saat discroll
     ------------------------------------------------------------------ */
  var marqueeRows = [];
  var marqueeShift = 0;
  var marqueeLastT = 0;
  var marqueeLastY = window.scrollY;
  var marqueeVisible = true;
  var MARQUEE_SPEED = 0.07; // px per milidetik (sekitar 70px per detik)

  function tickMarquee(t) {
    var dt = marqueeLastT ? Math.min(t - marqueeLastT, 64) : 16;
    marqueeLastT = t;
    var y = window.scrollY;
    var dy = Math.abs(y - marqueeLastY);
    marqueeLastY = y;
    if (marqueeVisible) {
      marqueeShift += dt * MARQUEE_SPEED + Math.min(dy, 120) * 0.45;
      marqueeRows.forEach(function (row) {
        var off = marqueeShift % row.width;
        var x = row.dir < 0 ? -off : -row.width + off;
        row.el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,0)';
      });
    }
    requestAnimationFrame(tickMarquee);
  }

  function initMarquee() {
    var box = $('.marquee');
    if (!box || reduceMotion) return;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        marqueeVisible = entries[0].isIntersecting;
      }).observe(box);
    }
    requestAnimationFrame(tickMarquee);
  }

  function setupMarquee() {
    marqueeRows = $$('[data-marquee]').map(function (row) {
      var chunk = row.querySelector('.marquee__chunk');
      $$('.marquee__chunk', row).slice(1).forEach(function (c) { c.remove(); });
      var w = chunk.getBoundingClientRect().width || 1;
      var copies = Math.ceil((window.innerWidth * 1.2) / w) + 2;
      for (var i = 0; i < copies; i++) row.appendChild(chunk.cloneNode(true));
      return { el: row, width: w, dir: parseFloat(row.dataset.marquee) };
    });
  }

  /* ------------------------------------------------------------------
     6. Galeri horizontal (scroll vertikal menggeser foto)
     ------------------------------------------------------------------ */
  var gallery = $('#galeri');
  var track = $('#gallery-track');
  var shots = $$('.shot', track);
  var galleryDist = 0;
  var galleryCurrent = $('#gallery-current');
  var galleryBar = $('#gallery-bar');
  var galleryPinned = false;

  function setupGallery() {
    if (reduceMotion || !gallery) return;
    galleryPinned = true;
    gallery.classList.add('is-pinned');
    galleryDist = Math.max(0, track.scrollWidth - window.innerWidth);
    gallery.style.height = (galleryDist + window.innerHeight) + 'px';
  }

  /* ------------------------------------------------------------------
     7. Loop scroll: parallax dan semua efek yang mengikuti posisi scroll
     ------------------------------------------------------------------ */
  var speedEls = $$('[data-speed]');
  var hero = $('.hero');
  var heroInner = $('.hero__inner');
  var drifts = $$('[data-drift]');
  var footer = $('.footer');
  var footerBrand = $('[data-footer-brand]');
  var progressFill = $('#progress-fill');
  var ticking = false;

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  function update() {
    ticking = false;
    var y = window.scrollY;
    var vh = window.innerHeight;
    var vw = window.innerWidth;

    updateHeader(y, vh);

    // Progress barber pole
    var max = document.documentElement.scrollHeight - vh;
    var p = max > 0 ? y / max : 0;
    if (progressFill) {
      progressFill.style.setProperty('--p', p.toFixed(4));
      progressFill.style.backgroundPosition = '0 ' + (y * 0.15).toFixed(1) + 'px';
    }

    if (reduceMotion) return;

    // Parallax umum
    speedEls.forEach(function (el) {
      var r = el.parentElement.getBoundingClientRect();
      if (r.bottom < -300 || r.top > vh + 300) return;
      var offset = r.top + r.height / 2 - vh / 2;
      el.style.transform = 'translate3d(0,' + (-offset * parseFloat(el.dataset.speed)).toFixed(1) + 'px,0)';
    });

    // Hero: teks memudar dan naik saat discroll
    if (hero) {
      var hp = clamp(y / vh, 0, 1);
      if (doc.classList.contains('intro-done') || !doc.classList.contains('js')) {
        heroInner.style.transform = 'translate3d(0,' + (-hp * 90).toFixed(1) + 'px,0)';
        heroInner.style.opacity = (1 - hp * 1.3).toFixed(3);
      }
    }

    // Teks besar bergaris ("PRICE LIST", "THE CREW") bergeser ke samping
    drifts.forEach(function (el) {
      var pr = el.parentElement.getBoundingClientRect();
      if (pr.bottom > 0 && pr.top < vh) {
        el.style.transform = 'translate3d(' + ((pr.top - vh) * 0.3).toFixed(1) + 'px,0,0)';
      }
    });

    // Galeri horizontal
    if (galleryPinned) {
      var gr = gallery.getBoundingClientRect();
      var total = gallery.offsetHeight - vh;
      var gp = total > 0 ? clamp(-gr.top / total, 0, 1) : 0;
      if (gr.bottom > 0 && gr.top < vh) {
        track.style.transform = 'translate3d(' + (-gp * galleryDist).toFixed(1) + 'px,0,0)';
        galleryBar.style.setProperty('--g', gp.toFixed(4));
        var idx = Math.min(shots.length, Math.round(gp * (shots.length - 1)) + 1);
        galleryCurrent.textContent = (idx < 10 ? '0' : '') + idx;
        shots.forEach(function (shot) {
          var sr = shot.getBoundingClientRect();
          var rel = (sr.left + sr.width / 2 - vw / 2) / vw;
          shot.style.setProperty('--px', (rel * -7).toFixed(2) + '%');
        });
      }
    }

    // Tulisan besar di footer naik saat footer terlihat
    if (footer && footerBrand) {
      var fr = footer.getBoundingClientRect();
      if (fr.top < vh) {
        var fp = clamp((vh - fr.top) / fr.height, 0, 1);
        footerBrand.style.setProperty('--fy', ((1 - fp) * 60).toFixed(1) + '%');
      }
    }
  }

  /* ------------------------------------------------------------------
     8. Preview foto saat hover daftar layanan (desktop)
     ------------------------------------------------------------------ */
  function initServicePreview() {
    var list = $('.services__list');
    var preview = $('.service-preview');
    if (!list || !preview || !finePointer || reduceMotion) return;
    var img = $('img', preview);
    var tx = 0, ty = 0, x = 0, y = 0, raf = null, preloaded = false;

    function loop() {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      var w = preview.offsetWidth, h = preview.offsetHeight;
      var left = x + 36;
      if (left + w > window.innerWidth - 16) left = x - w - 36;
      var rot = clamp((tx - x) * 0.04, -7, 7);
      preview.style.transform = 'translate3d(' + left.toFixed(1) + 'px,' + (y - h / 2).toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg)';
      raf = (Math.abs(tx - x) > 0.4 || Math.abs(ty - y) > 0.4) ? requestAnimationFrame(loop) : null;
    }

    list.addEventListener('pointerenter', function (e) {
      x = tx = e.clientX; y = ty = e.clientY;
      if (!preloaded) {
        preloaded = true;
        $$('.service__thumb', list).forEach(function (t) { var i = new Image(); i.src = t.getAttribute('src'); });
      }
    });
    list.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!raf) raf = requestAnimationFrame(loop);
    });
    $$('.service', list).forEach(function (li) {
      li.addEventListener('pointerenter', function () {
        img.src = $('.service__thumb', li).getAttribute('src');
        preview.classList.add('is-visible');
      });
    });
    list.addEventListener('pointerleave', function () { preview.classList.remove('is-visible'); });
    window.addEventListener('scroll', function () { preview.classList.remove('is-visible'); }, { passive: true });
  }

  /* ------------------------------------------------------------------
     9. Kursor lingkaran dan tombol magnetis (desktop)
     ------------------------------------------------------------------ */
  function initPointerFx() {
    if (!finePointer || reduceMotion) return;
    var cursor = $('.cursor');
    var x = -100, y = -100, tx = -100, ty = -100, raf = null;

    function loop() {
      x += (tx - x) * 0.28;
      y += (ty - y) * 0.28;
      cursor.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      raf = (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) ? requestAnimationFrame(loop) : null;
    }
    window.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX; ty = e.clientY;
      cursor.classList.add('is-visible');
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { cursor.classList.remove('is-visible'); });
    document.addEventListener('pointerover', function (e) {
      cursor.classList.toggle('is-hover', !!e.target.closest('a, button, select, label[for]'));
    });

    $$('.magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.setProperty('--magnet-x', ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px');
        btn.style.setProperty('--magnet-y', ((e.clientY - r.top - r.height / 2) * 0.32).toFixed(1) + 'px');
      });
      btn.addEventListener('pointerleave', function () {
        btn.style.setProperty('--magnet-x', '0px');
        btn.style.setProperty('--magnet-y', '0px');
      });
    });
  }

  /* ------------------------------------------------------------------
     10. Lightbox galeri
     ------------------------------------------------------------------ */
  function initLightbox() {
    var dlg = $('#lightbox');
    if (!dlg || typeof dlg.showModal !== 'function') return;
    var buttons = $$('.shot__btn');
    var img = $('#lightbox-img');
    var cap = $('#lightbox-cap');
    var index = 0;

    function show(i) {
      index = (i + buttons.length) % buttons.length;
      var src = $('img', buttons[index]);
      img.src = src.getAttribute('src').replace(/w=\d+/, 'w=1800');
      img.alt = src.alt;
      cap.textContent = (index + 1 < 10 ? '0' : '') + (index + 1) + ' / ' + (buttons.length < 10 ? '0' : '') + buttons.length + ', ' + buttons[index].dataset.caption;
    }
    function labelButtons() {
      buttons.forEach(function (b) { b.setAttribute('aria-label', t('enlarge', { c: b.dataset.caption })); });
    }
    labelButtons();
    onLang(labelButtons);
    buttons.forEach(function (b, i) {
      b.setAttribute('aria-haspopup', 'dialog');
      b.addEventListener('click', function () {
        show(i);
        dlg.showModal();
        doc.classList.add('lb-open');
      });
    });
    function closeLightbox() {
      if (dlg.open) dlg.close();
      doc.classList.remove('lb-open');
    }
    dlg.addEventListener('close', function () { doc.classList.remove('lb-open'); });
    $('#lightbox-close').addEventListener('click', closeLightbox);
    $('#lightbox-prev').addEventListener('click', function () { show(index - 1); });
    $('#lightbox-next').addEventListener('click', function () { show(index + 1); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) closeLightbox(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }

  /* ------------------------------------------------------------------
     11. Status buka / tutup
     ------------------------------------------------------------------ */
  function updateOpenStatus() {
    var now = jakartaMinutes();
    var isOpen = now >= SHOP.openMinute && now < SHOP.closeMinute;
    var closingSoon = isOpen && SHOP.closeMinute - now <= 60;
    var text, short;
    if (closingSoon) {
      text = t('closingSoon', { t: fmtTime(SHOP.closeMinute) });
      short = t('closingSoonShort');
    } else if (isOpen) {
      text = t('openNow', { t: fmtTime(SHOP.closeMinute) });
      short = t('openNowShort');
    } else {
      text = t('closedNow', { t: fmtTime(SHOP.openMinute) });
      short = t('closedNowShort');
    }
    $$('[data-open-status]').forEach(function (el) {
      el.classList.toggle('is-open', isOpen);
      // data-open-status="short": versi pendek untuk hero (jamnya sudah tertulis besar)
      $('.status__text', el).textContent = el.getAttribute('data-open-status') === 'short' ? short : text;
    });
  }

  /* ------------------------------------------------------------------
     12. Form booking yang menyusun pesan WhatsApp
     ------------------------------------------------------------------ */
  function initBooking() {
    var form = $('#booking-form');
    if (!form) return;
    var name = $('#f-name'), service = $('#f-service'), date = $('#f-date'), time = $('#f-time'), note = $('#f-note');
    var barber = $('#f-barber');
    var status = $('#form-status');

    // Pilihan kapster diambil dari kartu di section Tim
    $$('.member[data-barber] .member__name').forEach(function (h) {
      var opt = document.createElement('option');
      opt.textContent = h.textContent.trim();
      barber.appendChild(opt);
    });

    for (var m = SHOP.openMinute; m <= SHOP.closeMinute - SHOP.slotMinutes; m += SHOP.slotMinutes) {
      var opt = document.createElement('option');
      opt.value = fmtTime(m);
      opt.textContent = fmtTime(m) + ' WIB';
      time.appendChild(opt);
    }
    date.min = jakartaDateISO();

    function toMinutes(v) { var p = v.split('.'); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
    function refreshSlots() {
      var today = date.value === jakartaDateISO();
      var now = jakartaMinutes();
      $$('option', time).forEach(function (o) {
        if (!o.value) return;
        o.disabled = today && toMinutes(o.value) < now + 15;
      });
      if (time.selectedOptions[0] && time.selectedOptions[0].disabled) time.value = '';
    }
    date.addEventListener('change', refreshSlots);

    // Pesan error disimpan sebagai kunci TEXT supaya ikut berganti bahasa
    function setError(field, key) {
      var err = $('#' + field.id + '-err');
      if (key) {
        field.setAttribute('aria-invalid', 'true');
        field.setAttribute('aria-describedby', err.id);
        err.dataset.key = key;
        err.textContent = t(key);
      } else {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
        delete err.dataset.key;
        err.textContent = '';
      }
    }
    var renderStatus = null;
    function setStatus(render) {
      renderStatus = render;
      status.textContent = '';
      if (render) render();
    }
    onLang(function () {
      $$('.field__error', form).forEach(function (err) {
        if (err.dataset.key) err.textContent = t(err.dataset.key);
      });
      if (renderStatus) setStatus(renderStatus);
    });
    [name, service, date, time].forEach(function (f) {
      f.addEventListener('input', function () { if (f.getAttribute('aria-invalid')) setError(f, ''); });
      f.addEventListener('change', function () { if (f.getAttribute('aria-invalid')) setError(f, ''); });
    });

    function validate() {
      var errors = [];
      var n = name.value.trim();
      if (n.length < 2) errors.push([name, 'errName']);
      if (!service.value) errors.push([service, 'errService']);
      if (!date.value) errors.push([date, 'errDate']);
      else if (date.value < jakartaDateISO()) errors.push([date, 'errPast']);
      if (!time.value) errors.push([time, 'errTime']);
      [name, service, date, time].forEach(function (f) { setError(f, ''); });
      errors.forEach(function (e) { setError(e[0], e[1]); });
      return errors;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      setStatus(null);
      refreshSlots();
      var errors = validate();
      if (errors.length) {
        errors[0][0].focus();
        var count = errors.length;
        setStatus(function () {
          status.textContent = count === 1 ? t('errCountOne') : t('errCount', { n: count });
        });
        return;
      }
      // Pesan WhatsApp ditulis dalam bahasa yang sedang dipakai pengunjung
      var tanggal = new Intl.DateTimeFormat(t('dateLocale'), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
        .format(new Date(date.value + 'T00:00:00'));
      var lines = [
        t('waHello'),
        '',
        t('waName') + ': ' + name.value.trim(),
        t('waService') + ': ' + service.value,
        t('waBarber') + ': ' + (barber.value || t('waAnyBarber')),
        t('waDate') + ': ' + tanggal,
        t('waTime') + ': ' + time.value + ' WIB'
      ];
      if (note.value.trim()) lines.push(t('waNote') + ': ' + note.value.trim());
      lines.push('', t('waAsk'));
      var url = 'https://wa.me/' + SHOP.whatsapp + '?text=' + encodeURIComponent(lines.join('\n'));

      window.open(url, '_blank', 'noopener');

      setStatus(function () {
        status.textContent = t('sent');
        var link = document.createElement('a');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = t('openWa');
        link.style.textDecoration = 'underline';
        status.appendChild(link);
      });
    });
  }

  /* ------------------------------------------------------------------
     Slideshow hero: foto berganti sendiri tiap SLIDE_MS milidetik.
     Berhenti sementara saat hero tidak terlihat atau tab browser disembunyikan.
     ------------------------------------------------------------------ */
  var SLIDE_MS = 6500;

  function initHeroSlides() {
    var heroEl = $('.hero');
    var slides = $$('.hero__slide');
    var ui = $('#hero-slider');
    var caption = $('#hero-caption');
    if (!heroEl || slides.length < 2) return;

    var current = 0;
    var timer = null;
    var heroVisible = true;
    if (ui) ui.hidden = false;

    function setCaption(i, animate) {
      if (!caption) return;
      caption.textContent = slides[i].dataset.caption || '';
      if (!animate) return;
      caption.classList.toggle('is-swap', false);
      void caption.offsetWidth; // ulang animasi teks
      caption.classList.add('is-swap');
    }

    function go(i) {
      if (i === current) return;
      slides.forEach(function (s) { s.classList.toggle('is-prev', false); });
      slides[current].classList.toggle('is-active', false);
      slides[current].classList.add('is-prev');
      slides[i].classList.add('is-active');
      current = i;
      setCaption(i, true);
    }

    function schedule() {
      clearTimeout(timer);
      if (!heroVisible || document.hidden || !doc.classList.contains('is-ready')) return;
      timer = setTimeout(function () {
        go((current + 1) % slides.length);
        schedule();
      }, SLIDE_MS);
    }

    setCaption(0, false);

    // Mode kurangi gerak: foto pertama saja, tidak berganti sendiri
    if (reduceMotion) return;

    // Mulai setelah intro pintu selesai
    if (doc.classList.contains('is-ready')) {
      schedule();
    } else {
      var mo = new MutationObserver(function () {
        if (doc.classList.contains('is-ready')) { mo.disconnect(); schedule(); }
      });
      mo.observe(doc, { attributes: true, attributeFilter: ['class'] });
    }

    document.addEventListener('visibilitychange', schedule);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
        schedule();
      }).observe(heroEl);
    }
  }

  /* ------------------------------------------------------------------
     13. Tim: kartu miring mengikuti kursor dan tombol booking per kapster
     ------------------------------------------------------------------ */
  function initTeam() {
    var barber = $('#f-barber');
    var field = $('#field-barber');

    $$('.member[data-barber]').forEach(function (member) {
      var memberName = $('.member__name', member).textContent.trim();
      var link = $('.member__book', member);
      if (link) {
        var labelLink = function () { link.setAttribute('aria-label', t('bookWith', { n: memberName })); };
        labelLink();
        onLang(labelLink);
        link.addEventListener('click', function () {
          if (!barber) return;
          barber.value = memberName;
          field.classList.remove('is-flash');
          void field.offsetWidth; // ulangi animasi sorotan
          field.classList.add('is-flash');
        });
      }

      if (!finePointer || reduceMotion) return;
      var card = $('.member__card', member);
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add('is-tilting');
        card.style.setProperty('--ry', (px * 8).toFixed(2) + 'deg');
        card.style.setProperty('--rx', (-py * 8).toFixed(2) + 'deg');
      });
      card.addEventListener('pointerleave', function () {
        card.classList.remove('is-tilting');
        card.style.setProperty('--ry', '0deg');
        card.style.setProperty('--rx', '0deg');
      });
    });
  }

  /* ------------------------------------------------------------------
     14. Salin alamat
     ------------------------------------------------------------------ */
  function initCopy() {
    var btn = $('#copy-address');
    var fb = $('#copy-feedback');
    if (!btn) return;
    var copied = false;
    var fbKey = '';
    function render() {
      btn.textContent = copied ? t('copied') : t('copy');
      fb.textContent = fbKey ? t(fbKey, { a: btn.dataset.address }) : '';
    }
    render();
    onLang(render);
    btn.addEventListener('click', function () {
      var text = btn.dataset.address;
      var done = function () {
        copied = true;
        fbKey = 'copyDone';
        render();
        setTimeout(function () { copied = false; render(); }, 2200);
      };
      var fallback = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
        ta.remove();
        if (ok) done();
        else { fbKey = 'copyFail'; render(); }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  }

  /* ------------------------------------------------------------------
     Mulai
     ------------------------------------------------------------------ */
  function setupLayout() {
    setupMarquee();
    setupGallery();
    update();
  }

  initLang();
  initIntro();
  initHeroSlides();
  initMarquee();
  initReveal();
  initCollage();
  initMenu();
  initServicePreview();
  initPointerFx();
  initLightbox();
  initBooking();
  initTeam();
  initCopy();
  updateOpenStatus();
  onLang(updateOpenStatus);
  setInterval(updateOpenStatus, 60 * 1000);

  var year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  setupLayout();
  window.addEventListener('scroll', onScroll, { passive: true });

  var resizeTimer;
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(setupLayout, 150);
  });
  // Ukur ulang setelah font selesai dimuat (lebar teks marquee bisa berubah)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(setupLayout);

  window.addEventListener('pageshow', function (e) {
    if (e.persisted) {
      doc.classList.remove('is-intro');
      doc.classList.add('intro-done', 'is-ready');
    }
  });
})();
