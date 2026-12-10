// Click-to-play videos (local MP4 or YouTube), one at a time
document.querySelectorAll('.vid').forEach(el => {
  el.addEventListener('click', () => {
    if (el.classList.contains('playing')) return;
    document.querySelectorAll('.vid.playing').forEach(stop);
    const src = el.dataset.src, yt = el.dataset.yt;
    let media;
    if (yt) {
      media = document.createElement('iframe');
      media.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
      media.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      media.allowFullscreen = true;
      media.title = el.getAttribute('aria-label') || 'Video';
    } else {
      media = document.createElement('video');
      media.src = src; media.controls = true; media.autoplay = true; media.playsInline = true;
      media.poster = el.querySelector('img').src;
    }
    el.appendChild(media);
    el.classList.add('playing');
  });
  el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); } });
});
function stop(el) {
  el.querySelectorAll('video,iframe').forEach(m => m.remove());
  el.classList.remove('playing');
}
// Hero phones: muted looping previews
// Hero loop: muted, starts at data-start (seconds) if given
document.querySelectorAll('.phone video').forEach(v => {
  v.muted = true; v.loop = false;
  const s = parseFloat(v.dataset.start || 0); v.addEventListener('loadedmetadata', () => { if (s) v.currentTime = s; });
  v.addEventListener('ended', () => { v.currentTime = s; v.play().catch(() => {}); });
  v.play().catch(() => {});
});
// Nav background on scroll
const nav = document.querySelector('nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
// Hero strip of work: duplicate the items once so the loop is seamless
document.querySelectorAll('.marquee').forEach(m => {
  const t = m.querySelector('.track');
  [...t.children].forEach(c => { const d = c.cloneNode(true); d.setAttribute('aria-hidden', 'true'); d.querySelector('img').alt = ''; t.appendChild(d); });
  m.classList.add('go');
});
// Industry tabs: show one segment, or all. Links to #clinics, #restaurants etc. open that tab.
(() => {
  const segs = [...document.querySelectorAll('.seg')];
  if (!segs.length) return;
  const ids = segs.map(s => s.id);
  const tabs = [...document.querySelectorAll('.segbar [data-filter]')];
  const apply = f => {
    segs.forEach(s => { s.hidden = f !== 'all' && s.id !== f; });
    tabs.forEach(t => t.classList.toggle('on', t.dataset.filter === f));
    document.querySelectorAll('.seg .vid.playing').forEach(stop);
  };
  const go = f => {
    apply(f);
    history.replaceState(null, '', f === 'all' ? location.pathname + location.search : '#' + f);
    const target = document.getElementById(f === 'all' ? ids[0] : f);
    requestAnimationFrame(() => target.scrollIntoView({ behavior: 'instant' }));
  };
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    const f = a.dataset.filter || a.getAttribute('href').slice(1);
    if (f === 'all' || ids.includes(f)) a.addEventListener('click', e => { e.preventDefault(); go(f); });
  });
  const fromHash = () => { const f = location.hash.slice(1); if (ids.includes(f)) go(f); };
  addEventListener('hashchange', fromHash);
  fromHash();
})();
// Client comments: show the rest on request
document.querySelectorAll('.qmore').forEach(b => b.addEventListener('click', () => {
  const g = b.previousElementSibling; g.classList.add('all');
  g.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
  b.remove();
}));
// WhatsApp: set the number (country code + area code + number, digits only) in <body data-wa="...">.
// While it is empty, every WhatsApp button stays hidden.
(() => {
  const num = (document.body.dataset.wa || '').replace(/\D/g, '');
  if (!num) return;
  const msg = document.documentElement.lang.startsWith('pt')
    ? 'Olá, Leonardo! Vi sua página e gostaria de um orçamento.'
    : "Hi Leonardo! I saw your page and I'd like to know more about the launch package.";
  document.querySelectorAll('a[data-wa]').forEach(a => {
    a.href = `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
    a.target = '_blank'; a.rel = 'noopener';
    a.hidden = false;
  });
})();
// Carousel showcase: arrows + slide counter
document.querySelectorAll('.car-view').forEach(v => {
  const s = v.querySelector('.slides'), n = s.children.length, c = v.querySelector('.car-count');
  const prev = v.querySelector('.prev'), next = v.querySelector('.next');
  const idx = () => s.clientWidth ? Math.round(s.scrollLeft / s.clientWidth) : 0;
  const upd = () => { const i = idx(); c.textContent = `${i + 1} / ${n}`; prev.disabled = i === 0; next.disabled = i === n - 1; };
  prev.addEventListener('click', () => s.scrollTo({ left: (idx() - 1) * s.clientWidth }));
  next.addEventListener('click', () => s.scrollTo({ left: (idx() + 1) * s.clientWidth }));
  s.addEventListener('scroll', () => requestAnimationFrame(upd), { passive: true });
  upd();
});
// Carousels: show the rest on request
document.querySelectorAll('.carmore').forEach(b => b.addEventListener('click', () => {
  const g = b.previousElementSibling; g.classList.add('all');
  g.querySelectorAll('.rv').forEach(el => el.classList.add('in'));
  b.remove();
}));
// Motion extras: scroll progress, staggered reveal, count-up numbers, hero depth
(() => {
  const bar = document.createElement('div'); bar.className = 'progress'; bar.setAttribute('aria-hidden', 'true'); document.body.appendChild(bar);
  const move = () => { const max = document.documentElement.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`; };
  addEventListener('scroll', move, { passive: true }); move();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.querySelectorAll('.steps2,.getgrid,.grid3,.grid4,.carousels,.promise,.more3d').forEach(g =>
    [...g.children].forEach((c, i) => { if (c.classList.contains('rv') || c.matches('.getgrid>div')) c.style.transitionDelay = `${(i % 4) * 90}ms,${(i % 4) * 90}ms,0ms,0ms`; }));
  const count = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    count.unobserve(e.target);
    const node = e.target.firstChild, end = parseInt(node.textContent, 10), t0 = performance.now();
    if (!end) return;
    const step = t => { const p = Math.min(1, (t - t0) / 900); node.textContent = Math.round(end * p); if (p < 1) requestAnimationFrame(step); };
    node.textContent = '0'; requestAnimationFrame(step);
  }), { threshold: .6 });
  document.querySelectorAll('.getgrid .big').forEach(el => count.observe(el));
  const hero = document.querySelector('.hero2'), phones = document.querySelector('.phones');
  if (hero && phones && matchMedia('(hover: hover)').matches) {
    hero.addEventListener('pointermove', e => { phones.style.translate = `${(e.clientX / innerWidth - .5) * -26}px ${(e.clientY / innerHeight - .5) * -18}px`; });
    hero.addEventListener('pointerleave', () => { phones.style.translate = ''; });
  }
})();
