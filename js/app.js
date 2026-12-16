/* Wedding invitation engine: JSON binding, vertical reveal, parallax, petals and QR. */
(async function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const safeText = (value, fallback = '') => value == null ? fallback : String(value);
  const escapeHTML = value => safeText(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);

  // Load JSON through a web server (GitHub Pages / local server), not file://.
  let D;
  try {
    // Prefer the editable JSON file when served from GitHub Pages or a local web server.
    // The embedded copy is a fallback so index.html can also be previewed directly on a phone.
    try {
      const response = await fetch('data/invitation.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      D = await response.json();
    } catch (fetchError) {
      const embedded = $('#invitation-data');
      if (!embedded) throw fetchError;
      D = JSON.parse(embedded.textContent);
      console.info('Using embedded invitation data for direct-file preview.');
    }
    if (!D || !D.couple || !Array.isArray(D.events)) throw new Error('JSON structure is incomplete');
  } catch (error) {
    const box = $('#err');
    box.hidden = false;
    box.textContent = 'নিমন্ত্রণের তথ্য লোড করা যায়নি। data/invitation.json এবং index.html-এর তথ্য পরীক্ষা করুন।';
    console.error('Invitation data could not be loaded:', error);
    return;
  }

  // Safe nested JSON text binding.
  const get = (object, path) => path.split('.').reduce((value, key) => value == null ? undefined : value[key], object);
  $$('[data-bind]').forEach(element => {
    const value = get(D, element.dataset.bind);
    if (value != null) element.textContent = safeText(value);
  });
  const bride = safeText(D.couple.bride, 'Bride');
  const groom = safeText(D.couple.groom, 'Groom');
  const joiner = safeText(D.couple.joiner, '&');
  document.title = `${bride} ${joiner} ${groom} | Wedding Invitation`;
  $('#cvNames').textContent = `${bride} & ${groom}`;
  $$('.orn').forEach(ornament => { ornament.replaceChildren(Object.assign(document.createElement('i'), { 'aria-hidden': 'true' })); });

  // Build event cards with DOM APIs; never inject customer data as HTML.
  const eventList = $('#events');
  D.events.forEach(event => {
    const item = document.createElement('li');
    item.className = 'rv';
    const iconWrap = document.createElement('div');
    iconWrap.className = 'ic';
    const icon = document.createElement('div');
    icon.className = 'art';
    const iconName = /^[a-z0-9-]+$/i.test(safeText(event.icon)) ? event.icon : 'wedding';
    icon.dataset.art = `icons/${iconName}.webp`;
    iconWrap.append(icon);
    const details = document.createElement('div');
    const name = document.createElement('b');
    name.textContent = safeText(event.name, 'Wedding Event');
    const when = document.createElement('span');
    when.textContent = `${safeText(event.date)}${event.date && event.time ? ' | ' : ''}${safeText(event.time)}`;
    details.append(name, when);
    item.append(iconWrap, details);
    eventList.append(item);
  });

  // Maps URLs must be HTTPS; reject javascript:, data: and malformed links.
  const mapsLink = safeText(D.venue && D.venue.mapsLink).trim();
  let validMapsUrl = '';
  try {
    const parsed = new URL(mapsLink);
    if (parsed.protocol === 'https:') validMapsUrl = parsed.href;
  } catch (_) { /* leave links disabled when URL is invalid */ }
  const qrFrame = $('#qrFrame');
  const mapsButton = $('#mapsBtn');
  if (validMapsUrl) {
    qrFrame.href = validMapsUrl;
    mapsButton.href = validMapsUrl;
  } else {
    qrFrame.removeAttribute('href');
    mapsButton.removeAttribute('href');
    mapsButton.setAttribute('aria-disabled', 'true');
    mapsButton.title = 'প্রথমে JSON ফাইলে সঠিক HTTPS Google Maps লিংক দিন';
  }

  // Crisp QR code on high-density mobile screens.
  if (validMapsUrl && window.QRCode && window.QRErrorCorrectLevel) {
    try {
      const qr = new QRCode(-1, QRErrorCorrectLevel.M);
      qr.addData(validMapsUrl);
      qr.make();
      const canvas = $('#qr');
      const context = canvas.getContext('2d');
      const modules = qr.getModuleCount();
      const logicalSize = 180;
      const ratio = Math.min(window.devicePixelRatio || 1, 3);
      canvas.width = logicalSize * ratio;
      canvas.height = logicalSize * ratio;
      canvas.style.width = `${logicalSize}px`;
      canvas.style.height = `${logicalSize}px`;
      context.scale(ratio, ratio);
      context.fillStyle = '#fff7e6';
      context.fillRect(0, 0, logicalSize, logicalSize);
      const quiet = 8;
      const cell = (logicalSize - quiet * 2) / modules;
      context.fillStyle = '#2a1245';
      for (let row = 0; row < modules; row++) {
        for (let col = 0; col < modules; col++) {
          if (qr.isDark(row, col)) context.fillRect(quiet + col * cell, quiet + row * cell, Math.ceil(cell), Math.ceil(cell));
        }
      }
    } catch (error) { console.error('QR generation failed:', error); }
  }

  // Load fixed artwork. Missing files remain visibly marked as temporary placeholders.
  const missingArtwork = [];
  await Promise.all($$('[data-art]').map(element => new Promise(resolve => {
    const relativePath = element.dataset.art.replace(/^\/+/, '');
    const imageUrl = `assets/${relativePath}`;
    const image = new Image();
    image.onload = () => {
      element.style.backgroundImage = `url("${imageUrl}")`;
      element.classList.remove('ph');
      resolve();
    };
    image.onerror = () => {
      element.classList.add('ph');
      missingArtwork.push(relativePath);
      resolve();
    };
    image.src = imageUrl;
  })));
  const uniqueMissing = [...new Set(missingArtwork)];
  if (uniqueMissing.length) {
    const badge = $('#phbadge');
    badge.hidden = false;
    badge.textContent = `অস্থায়ী ছবি: ${uniqueMissing.length}টি ফাইল বাকি`;
    console.warn('Artwork files still required (see ARTWORK_PROMPTS.md):\n' + uniqueMissing.join('\n'));
  }

  // Opening cover: guard against repeated taps while the transition is running.
  const cover = $('#cover');
  const openButton = $('#open');
  let opening = false;
  openButton.addEventListener('click', () => {
    if (opening) return;
    opening = true;
    openButton.disabled = true;
    cover.classList.add('go');
    const fadeDelay = calm ? 40 : 1100;
    const removeDelay = calm ? 100 : 2600;
    window.setTimeout(() => {
      cover.classList.add('done');
      document.body.classList.remove('locked');
      startReveal();
      window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    }, fadeDelay);
    window.setTimeout(() => cover.remove(), removeDelay);
  }, { passive: true });

  // Reveal elements only when they enter the viewport; never intercept touch scrolling.
  function startReveal() {
    if (!('IntersectionObserver' in window)) {
      $$('.rv').forEach(element => element.classList.add('in'));
      $('#heroTxt').classList.add('in');
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16, rootMargin: '0px 0px -5% 0px' });
    $$('.rv').forEach(element => observer.observe(element));
    const heroText = $('#heroTxt');
    heroText.classList.add('rv');
    observer.observe(heroText);
    $$('#events li').forEach((item, index) => { item.style.transitionDelay = `${index * 0.18}s`; });
  }

  // Lightweight parallax; passive scroll listener and requestAnimationFrame throttling.
  const parallaxItems = $$('[data-speed]');
  let framePending = false;
  function updateParallax() {
    const viewportHeight = window.innerHeight;
    parallaxItems.forEach(element => {
      const rect = element.getBoundingClientRect();
      if (rect.bottom < -200 || rect.top > viewportHeight + 200) return;
      const speed = Number(element.dataset.speed) || 0;
      element.style.translate = `0 ${((rect.top + rect.height / 2 - viewportHeight / 2) * -speed).toFixed(1)}px`;
    });
    framePending = false;
  }
  if (!calm) {
    window.addEventListener('scroll', () => {
      if (!framePending) {
        framePending = true;
        requestAnimationFrame(updateParallax);
      }
    }, { passive: true });
    window.addEventListener('resize', updateParallax, { passive: true });
    updateParallax();
  }

  // Decorative falling petals and golden sparkles; pointer-events are disabled in CSS.
  if (!calm) {
    const effects = $('#fx');
    const random = (min, max) => min + Math.random() * (max - min);
    const kinds = ['rose', 'marigold', 'lotus'];
    kinds.forEach(kind => {
      const image = new Image();
      image.onload = () => $$('.petal.' + kind).forEach(petal => {
        petal.classList.add('img');
        petal.style.backgroundImage = `url("assets/fx/petal-${kind}.webp")`;
      });
      image.src = `assets/fx/petal-${kind}.webp`;
    });
    for (let index = 0; index < 14; index++) {
      const petal = document.createElement('i');
      petal.className = `petal ${kinds[index % kinds.length]}`;
      const size = random(10, 20);
      petal.style.cssText = `left:${random(0, 100)}%;width:${size}px;height:${size * 1.3}px;animation-duration:${random(14, 26)}s;animation-delay:${-random(0, 26)}s;--dx:${random(-80, 80)}px`;
      effects.append(petal);
    }
    for (let index = 0; index < 22; index++) {
      const sparkle = document.createElement('i');
      sparkle.className = 'sp';
      sparkle.style.cssText = `left:${random(0, 100)}%;top:${random(0, 100)}%;animation-delay:${-random(0, 3)}s;animation-duration:${random(2, 5)}s`;
      effects.append(sparkle);
    }
  }
})();
