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
// Hero loop: skip the fade-in from black and loop the lively part
document.querySelectorAll('.phone video').forEach(v => {
  v.muted = true; v.loop = false;
  v.addEventListener('loadedmetadata', () => { v.currentTime = 2.5; });
  v.addEventListener('timeupdate', () => { if (v.currentTime > 29) v.currentTime = 2.5; });
  v.addEventListener('ended', () => { v.currentTime = 2.5; v.play().catch(() => {}); });
  v.play().catch(() => {});
});
// Nav background on scroll
const nav = document.querySelector('nav');
const onScroll = () => nav.classList.toggle('solid', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
// Reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
