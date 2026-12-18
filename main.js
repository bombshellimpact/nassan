/* Gentle scroll-in reveals. Content stays fully visible if this script does not run,
   and nothing animates for visitors who have asked their device to reduce motion. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  var sel = '.train-divider, .section-head, .pillar, .card, .event, .help-card, .stat, .story, .collage, .split > div, .split > img, .split > form, .give-card, .tax-note, .resource, .tier, .coming-soon, .timeline li, .pillar-head, .trust li';
  var items = Array.prototype.slice.call(document.querySelectorAll(sel));
  if (!items.length) return;
  document.documentElement.classList.add('js');
  items.forEach(function (el) {
    el.classList.add('reveal');
    var i = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
    el.style.transitionDelay = Math.min(i, 5) * 90 + 'ms';
  });
  var ticking = false;
  function check() {
    ticking = false;
    var limit = (window.innerHeight || document.documentElement.clientHeight) * 0.94;
    items = items.filter(function (el) {
      if (el.getBoundingClientRect().top < limit) { el.classList.add('in'); return false; }
      return true;
    });
    if (!items.length) {
      window.removeEventListener('scroll', request);
      window.removeEventListener('resize', request);
    }
  }
  function request() { if (!ticking) { ticking = true; (window.requestAnimationFrame || setTimeout)(check); } }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  window.addEventListener('load', check);
  check();
  /* Safety net: never leave anything hidden if scrolling events are unavailable */
  setTimeout(check, 600);
})();
