/* Methodology: the scenarios table (from the saved runs) and the "On this page" scroll marker. */
(function () {
  'use strict';
  var SB = window.SB, $ = SB.$;
  var by = {};
  SB.games.forEach(function (g) {
    var k = g.scenario, x = by[k] || (by[k] = { scenario: k, tracks: {}, cohorts: {}, seeds: {}, n: 0 });
    x.tracks[g.track === 'arena' ? 'Arena' : 'Campaign'] = 1; x.cohorts[g.cohort] = 1; x.seeds[g.seed] = 1; x.n++;
  });
  var keys = Object.keys(by).sort();
  $('#scenarios tbody').replaceChildren.apply($('#scenarios tbody'), keys.map(function (k) {
    const x = by[k];
    const label = Object.keys(x.tracks).join(', ') + ' · ' + x.n + ' starts · seeds ' + Object.keys(x.seeds).sort().join(', ');
    const tr = SB.el('tr', null, SB.el('th', {scope:'row'}, k), SB.el('td', null, label));
    return tr;
  }));
  var links = SB.$$('.toc a'), secs = links.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  function mark() { var at = 0; secs.forEach(function (s, i) { if (s.getBoundingClientRect().top < window.innerHeight * 0.35) at = i; }); links.forEach(function (a, i) { if (i === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }
  var ticking = false;
  window.addEventListener('scroll', function () { if (ticking) return; ticking = true; requestAnimationFrame(function () { ticking = false; mark(); }); }, { passive: true });
  mark();
})();
