/* Skills: the practice results, then the scripted checks as category sections of challenge cards. */
(function () {
  'use strict';
  var SB = window.SB, el = SB.el, s = SB.D.skills, c = s.counts, P = SB.$('#skills-root');
  var fmt = function (r) { return (r.passed ? 'pass' : 'fail') + ' ' + Math.round(r.score * 100); };
  var one = function (x) { return (x * 100).toFixed(1); };
  var signed = function (x) { return (x < 0 ? '−' : x > 0 ? '+' : '') + one(Math.abs(x)); };
  var facts = function (pairs) { return el('div', { class: 'kv' }, pairs.map(function (x) { return el('span', null, x[0] + ': ', el('b', null, String(x[1]))); })); };
  var title = {};
  s.results.forEach(function (r) { title[r.id] = r.title; });

  var practice = el('section', { class: 'skillcat', id: 'practice-results', 'aria-labelledby': 'h-practice-results' }, el('h2', { id: 'h-practice-results' }, 'Practice results'),
    el('p', { class: 'ev' }, 'Points out of 100 on private versions of each challenge. Before: no notes. Own notes: after five practice tries at this challenge. Other notes: with notes from a different challenge. The practice gain is own notes minus other notes, and a pass needs +20 with the whole 95% range above zero.'));
  SB.D.practice.models.forEach(function (m) {
    var rows = m.results.slice().sort(function (a, b) { return b.gain - a.gain; });
    practice.append(el('h3', null, m.name),
      facts([['Practice gain', signed(m.gain) + ' (' + signed(m.range[0]) + ' to ' + signed(m.range[1]) + ')'], ['Result', m.verdict], ['Before', Math.round(m.before * 100)], ['Own notes', Math.round(m.own_notes * 100)], ['Other notes', Math.round(m.other_notes * 100)], ['Games', m.games]]),
      m.left_out ? el('p', { class: 'ev' }, 'It practiced only the ' + m.challenges + ' challenges where its first score was 80 or less, and these averages cover those. Over all ' + (m.challenges + m.left_out.length) + ' its first score averaged ' + Math.round(m.before_all * 100) + '.') : '',
      el('details', { class: 'more' }, el('summary', null, 'Scores for all ' + m.challenges + ' challenges'),
        el('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-label': m.name + ', practice scores' }, el('table', { class: 'grid' }, el('caption', null, 'Each score is the average of one or two games, so a single row is noisy. Only the overall gain is a result.'),
          el('thead', null, el('tr', null, ['Challenge', 'Before', 'Own notes', 'Other notes', 'Gain'].map(function (h, i) { return el('th', { scope: 'col', class: i ? 'n' : null }, h); }))),
          el('tbody', null, rows.map(function (r) {
            return el('tr', null, el('th', { scope: 'row' }, title[r.id]), [one(r.before), one(r.own_notes), one(r.other_notes), signed(r.gain)].map(function (v) { return el('td', { class: 'n' }, v); }));
          }))))));
  });
  P.append(practice, el('section', { class: 'skillcat', 'aria-labelledby': 'h-checks' }, el('h2', { id: 'h-checks' }, 'How we checked the challenges')));

  P.append(el('div', { class: 'callout sep', role: 'note' }, el('p', null, el('b', null, s.note))));
  P.append(facts([['Defined', c.defined], ['Live-validated', c.live_validated], ['Draft', c.draft], ['Held-out spot-checked', c.heldout_spot_checked]]));
  P.append(el('p', { class: 'ev' }, el('b', null, 'Fingerprint of the private versions: '), el('code', { title: 'SHA-256 of the private seed file' }, s.heldout_commitment.slice(0, 16) + '…'), ', public since December 24, 2026, before any model played them. An earlier set, ', el('code', { title: 'SHA-256 of the earlier private seed file' }, s.previous_commitments[0].slice(0, 16) + '…'), ', was replaced before a model ever played it. We will reveal the seeds later, so anyone can check that they were fixed in advance.'));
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
  P.append(el('p', { class: 'ev' }, 'Each challenge has a scripted positive policy (meant to pass) and a scripted negative policy (meant to fail), played on the real game engine; the score runs from 0 to 100. This checks the challenges, not any model.'));
})();
