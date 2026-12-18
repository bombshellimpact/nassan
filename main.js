/* Gentle scroll-in reveals. Content stays fully visible if this script does not run,
   and nothing animates for visitors who have asked their device to reduce motion. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !('IntersectionObserver' in window)) return;
  var sel = '.section-head, .pillar, .card, .event, .help-card, .stat, .story, .collage, .split > div, .split > img, .split > form, .give-card, .tax-note, .resource, .tier, .coming-soon, .timeline li, .pillar-head, .trust li';
  var items = document.querySelectorAll(sel);
  document.documentElement.classList.add('js');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach(function (el, i) {
    el.classList.add('reveal');
    var sibs = el.parentNode ? Array.prototype.indexOf.call(el.parentNode.children, el) : 0;
    el.style.transitionDelay = Math.min(sibs, 5) * 90 + 'ms';
    io.observe(el);
  });
})();
