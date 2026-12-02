
(function () {
  'use strict';
  var fb = document.getElementById('flipbook');
  if (!fb) return;
  var pages = fb.getAttribute('data-pages').split(',').map(function (n) { return 'img/flip/p' + n + '.webp'; });
  var COVER = 'img/cover-hnw.webp';
  var n = pages.length; // even, so spreads never shift between loops
  pages.unshift(COVER); // A25: real cover opens the book once (pg(0)), sharp (no peek blur)
  var L = fb.querySelector('.fb-left img'), R = fb.querySelector('.fb-right img');
  var leaf = fb.querySelector('.fb-leaf');
  var F = leaf.querySelector('.fb-front img'), B = leaf.querySelector('.fb-back img');
  var k = 0, running = false;
  function pg(i) { return i ? pages[1 + (i - 1) % n] : COVER; }
  function set(img, src) { img.src = src; img.classList.toggle('is-cover', src === COVER); }
  /* 12-02: preload the pages only when the book is near the screen (was: on page load, competing with the top of the page) */
  var pre = function () { pages.forEach(function (src) { new Image().src = src; }); };
  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); pre(); } }, { rootMargin: '1200px 0px' }); io.observe(fb); } else pre();
  set(L, pg(0)); set(R, pg(1));
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return; // static spread; the offer is always on top
  var offer = document.querySelector('.fb-offer');
  if (offer) offer.classList.add('fb-wait'); // A26: offer rises after a few spreads, or 3 s after first view (fast scrollers)
  var seen = false;

  function turn() {
    set(F, pg(k + 1)); set(B, pg(k + 2)); set(R, pg(k + 3));
    leaf.classList.add('is-on', 'is-turning');
  }
  leaf.addEventListener('animationend', function (e) {
    if (e.target !== leaf) return;
    k += 2; set(L, pg(k));
    if (offer && k >= 4) offer.classList.remove('fb-wait');
    leaf.classList.remove('is-on', 'is-turning');
    if (running) setTimeout(function () { if (running) turn(); }, 1900); // rest on each spread
  });
  // only turn while on screen (saves battery), resume when back
  new IntersectionObserver(function (es) {
    var on = es[0].isIntersecting;
    if (on && !seen && offer) { seen = true; setTimeout(function () { offer.classList.remove('fb-wait'); }, 3000); }
    if (on && !running) { running = true; if (!leaf.classList.contains('is-turning')) setTimeout(turn, 600); }
    else if (!on) running = false;
  }, { threshold: 0.25 }).observe(fb);
})();
