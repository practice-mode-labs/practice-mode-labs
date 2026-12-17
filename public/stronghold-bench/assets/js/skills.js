/* Skills: the v1 validation grid, as category sections of challenge cards. Scripted policies only: no model scores. */
(function () {
  'use strict';
  var SB = window.SB, el = SB.el, s = SB.D.skills, c = s.counts, P = SB.$('#skills-root');
  var fmt = function (r) { return (r.passed ? 'pass' : 'fail') + ' ' + r.score.toFixed(2); };
  P.append(el('div', { class: 'callout sep', role: 'note' }, el('p', null, el('b', null, s.note))));
  P.append(el('div', { class: 'kv' }, [['Defined', c.defined], ['Live-validated', c.live_validated], ['Draft', c.draft], ['Held-out spot-checked', c.heldout_spot_checked]].map(function (x) { return el('span', null, x[0] + ': ', el('b', null, String(x[1]))); })));
  P.append(el('p', { class: 'ev' }, el('b', null, 'Held-out commitment: '), el('code', { title: 'SHA-256 of the private held-out seed file' }, s.heldout_commitment.slice(0, 16) + '…'), '. A commitment is published now and the seeds are revealed later, so anyone can check that the held-out seeds were fixed before any model ran.'));
  s.categories.forEach(function (k) {
    var sec = el('section', { class: 'skillcat', 'aria-labelledby': 'sk-' + k.id }, el('h2', { id: 'sk-' + k.id }, k.title));
    var row = el('div', { class: 'skills3' });
    s.results.filter(function (r) { return r.category === k.id; }).forEach(function (r) {
      var pub = r.checks[0], more = r.checks.slice(1);
      row.append(el('article', { class: 'skill' }, el('h3', null, r.title), el('span', { class: 'gid' }, r.id + ' · spec seed ' + r.seed), el('p', null, r.objective),
        el('div', { class: 'res' }, el('span', null, 'Positive (' + pub.positive.policy + '): ', el('b', null, fmt(pub.positive))), el('span', null, 'Negative (' + pub.negative.policy + '): ', el('b', null, fmt(pub.negative)))),
        more.map(function (m) { return el('span', { class: 'gid' }, 'Second seed ' + m.seed + ': positive ' + fmt(m.positive) + ', negative ' + fmt(m.negative)); })));
    });
    sec.append(row); P.append(sec);
  });
  P.append(el('p', { class: 'ev' }, el('b', null, 'Source: '), s.source, s.updated ? ' Updated ' + s.updated + '.' : ''));
  P.append(el('p', { class: 'ev' }, 'Each challenge has a scripted positive policy (meant to pass) and a scripted negative policy (meant to fail), played on the real game engine; the score runs from 0 to 1. This validates the challenges, not any model.'));
})();
