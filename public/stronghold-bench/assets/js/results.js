/* Arena, Campaign and Legacy-pilot renderers. The numbers and sentences follow the v1 page's inline script
   (index.html of the v1 staging site); only the markup is new. */
(function () {
  'use strict';
  var SB = window.SB, el = SB.el, nm = SB.nm, usd = SB.usd, int = SB.int;

  function table(label, head, rows, cap) {
    var t = el('table', { class: 'grid' }, cap ? el('caption', null, cap) : null,
      el('thead', null, el('tr', null, head.map(function (h) { return el('th', { scope: 'col' }, h); }))),
      el('tbody', null, rows.map(function (r) {
        return el('tr', null, r.map(function (c, i) { return i === 0 ? el('th', { scope: 'row' }, c) : el('td', { class: (typeof c === 'string' && /^[\d$—(+−\-.,%\s/]+/.test(c)) ? 'n' : null }, c); }));
      })));
    return el('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-label': label }, t);
  }
  SB.table = table;

  SB.status = function (g) {
    var s = [[g.started, 'started'], [g.finished, 'finished'], [g.timeout, 'wall-clock timeouts'], [g.error, 'technical failures'], [g.stopped, 'budget stops']];
    return el('p', { class: 'status' }, s.map(function (x, i) { return [i ? ' · ' : '', el('span', null, int(x[0]) + ' ' + x[1])]; }));
  };
  SB.outcomes = function (o) { return 'Game outcomes of the finished games: lord dead ' + o.lord_dead + ' · lord-health tiebreak ' + o.lord_health + ' · draw ' + o.draw + (o.other ? ' · other ' + o.other : ''); };
  SB.cost = function (e, n) {
    return el('p', { class: 'ev' }, el('b', null, 'Cost: '), usd(e.cost_total) + ' total · ' + (e.cost_per_finished_game == null ? 'no finished games' : usd(e.cost_per_finished_game) + ' per finished game') +
      (e.cost_per_rated_pair != null ? ' · ' + usd(e.cost_per_rated_pair) + ' per rated pair' : '') + ' · ' + int(e.requests) + ' requests. ', el('b', null, 'Basis: '), (e.cost_basis || []).join('; ') + '. ',
      n || 'Cost counts every started game, finished or not.');
  };

  function rangeBar(r, lo, hi, anchor) {
    var w = hi - lo || 1, L = (r.low - lo) / w * 100, W = Math.max((r.high - r.low) / w * 100, 1), P = (r.rating - lo) / w * 100;
    return el('span', { class: 'range', style: '--mid:' + ((anchor - lo) / w * 100) + '%', 'aria-hidden': 'true' }, el('i', { class: 'range-bar', style: 'left:' + L + '%;width:' + W + '%' }), el('b', { class: 'range-dot', style: 'left:' + P + '%' }));
  }

  /* One cohort at a time, with unrated players last and no ordinal claims. */
  SB.arenaBoard = function (c, opts) {
    opts = opts || {};
    var pl = c.players, rt = (c.rating && c.rating.players) || {}, names = Object.keys(pl);
    names.sort(function (a, b) { return ((rt[b] || {}).rating == null ? -1 : rt[b].rating) - ((rt[a] || {}).rating == null ? -1 : rt[a].rating) || nm(a).localeCompare(nm(b)); });
    var all = Object.keys(rt).map(function (k) { return rt[k]; }), lo = Math.min.apply(null, all.map(function (r) { return r.low; })), hi = Math.max.apply(null, all.map(function (r) { return r.high; }).concat(1));
    var oneRated = c.pairs.rated === 1, games = SB.games.filter(function (g) { return g.cohort === c.cohort; }).sort(function (a, b) { return a.num - b.num; });

    var rows = names.map(function (m) {
      var r = rt[m], p = pl[m], anchor = r && m === c.rating.anchor, mine = games.filter(function (g) { return g.p1 === m || g.p2 === m; });
      var cell;
      if (!r) cell = el('span', { class: 'quiet' }, 'not rated');
      else cell = el('span', { class: 'rate' }, el('strong', null, String(SB.r0(r.rating))), anchor ? el('span', { class: 'ci' }, 'anchor' + (oneRated ? ', one pair' : '')) : [rangeBar(r, lo, hi, c.rating.anchor_rating), el('span', { class: 'ci' }, SB.r0(r.low) + '–' + SB.r0(r.high) + (oneRated ? ', one pair' : ''))]);

      var name = opts.onModel ? el('button', { type: 'button', class: 'name-btn', 'aria-haspopup': 'dialog', 'data-model': m, 'aria-label': nm(m) + ': open its games' }, SB.html('span', SB.who(m))) : SB.html('span', SB.who(m));
      var tr = el('tr', { class: opts.onModel ? 'row-click row' : null, 'data-model': m },
        el('th', { scope: 'row' }, name), el('td', { class: 'rate-col' }, cell),
        el('td', { class: 'n' }, String(p.rated_games)), el('td', { class: 'hide-sm' }, p.wins + ' – ' + p.draws + ' – ' + p.losses), el('td', { class: 'hide-md n' }, String(p.started)), el('td', { class: 'hide-md n' }, String(p.timeout + p.error)),
        el('td', { class: 'hide-sm' }, SB.formChips(mine, m)));
      return tr;
    });
    var thead = el('thead', null, el('tr', null, el('th', { scope: 'col' }, 'Model'), el('th', { class: 'rate-col', scope: 'col' }, 'Rating (95% interval)'),
      el('th', { class: 'n', scope: 'col' }, 'Rated games'), el('th', { class: 'hide-sm', scope: 'col', title: 'Wins, draws, losses over all finished games' }, 'W – D – L*'), el('th', { class: 'hide-md n', scope: 'col' }, 'Started'), el('th', { class: 'hide-md n', scope: 'col' }, 'Timeouts, failures'), el('th', { class: 'hide-sm', scope: 'col' }, 'Starts by run number')));
    var tbl = el('table', { class: 'standings', 'aria-label': 'Arena ratings for ' + c.cohort }, thead, el('tbody', null, rows));
    // Sort observations without assigning ranks to uncertain estimates.
    const keys = [m => nm(m), m => rt[m]?.rating, m => pl[m].rated_games, null, m => pl[m].started, m => pl[m].timeout + pl[m].error];
    Array.from(thead.rows[0].cells).forEach((th, index) => {
      const key = keys[index];
      if (!key) return;
      const button = el('button', {class: 'sort', type:'button'}, th.textContent);
      th.replaceChildren(button);
      if (index === 1) th.setAttribute('aria-sort','descending');
      button.addEventListener('click', () => {
        const dir = th.getAttribute('aria-sort') === 'descending' ? 1 : -1;
        thead.querySelectorAll('th').forEach(h => h.removeAttribute('aria-sort'));
        th.setAttribute('aria-sort', dir === 1 ? 'ascending' : 'descending');
        const numeric = (a,b) => a == null || b == null ? Number(a == null)-Number(b == null) : (a-b)*dir;
        rows.sort((a,b) => index ? numeric(key(a.dataset.model),key(b.dataset.model)) : dir*key(a.dataset.model).localeCompare(key(b.dataset.model)));
        tbl.tBodies[0].append(...rows);
      });
    });
    var board = el('div', { class: 'board lb' }, el('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-label': 'Arena ratings for ' + c.cohort }, tbl));
    if (opts.onModel) tbl.addEventListener('click', function (e) { var r = e.target.closest('tr[data-model]'); if (r) opts.onModel(r.dataset.model, c); });
    return board;
  };

  SB.arenaNotes = function (c, opts) {
    opts = opts || {};
    var rt = (c.rating && c.rating.players) || {}, rs = Object.keys(rt).map(function (k) { return rt[k]; });
    var allOne = c.sign_tests.length > 0 && c.sign_tests.every(function (s) { return s.p_value >= 1; });
    var overlap = rs.length > 1 && rs.every(function (a) { return rs.every(function (b) { return a.low <= b.high && b.low <= a.high; }); });
    var sep = el('p', { class: 'callout sep' }, allOne ? [el('b', null, 'Not yet separated. '), 'Every sign test over pairs gives p = 1' + (overlap ? ' and the 95% intervals overlap' : '') + '. '] : null,
      'Ratings are Bradley–Terry with 95% bootstrap intervals over rated pairs, anchored at ' + c.rating.anchor_rating + ' (' + nm(c.rating.anchor) + '). ' + SB.onePair(c));
    var out = [
      el('p', { class: 'status' }, c.scenarios.join(', ') + ' · seeds ' + c.seeds.join(', ')), SB.status(c.games), el('p', { class: 'status' }, SB.outcomes(c.games.outcomes)),
      el('p', { class: 'status' }, c.pairs.rated + ' of ' + c.pairs.total + ' pairs rated' + (c.pairs.total - c.pairs.rated ? ' · ' + (c.pairs.total - c.pairs.rated) + ' not rated because a leg timed out or has no partner' : '')),
      sep,
      el('p', { class: 'ev' }, '* W – D – L counts all finished games, including unrated ones. The bar shows the 95% interval and the diamond is the rating. Each letter is one start: W won, L lost, T wall-clock timeout (never a draw, never rated), D draw, E technical failure.'),
      c.sign_tests.length ? el('p', { class: 'ev' }, el('b', null, 'Sign tests over pairs: '), c.sign_tests.map(function (s) { return nm(s.a) + ' vs ' + nm(s.b) + ': +' + s.positive + ' −' + s.negative + ' =' + s.ties + ', ' + SB.pv(s.p_value); }).join(' · ') + '.') : null,
      SB.cost(c.efficiency)
    ];
    return out;
  };

  SB.pairsTable = function (c) {
    var rows = c.pairs.list.map(function (x) {
      var legs = x.legs.map(function (run, i) { return SB.html('span', '<a href="' + SB.matchUrl(run) + '">' + run + '</a>' + (i < x.legs.length - 1 ? ', ' : '')); });
      return [el('span', null, legs), x.rated ? 'rated' : 'not rated', x.rated ? x.result.replace(/llm:\S+/g, nm) : (x.why_not_rated || '')];
    });
    return table('Pairs for ' + c.cohort, ['Legs', 'Rated?', 'Result or reason'], rows);
  };

  /* Head to head: for each ordered pair of models, finished games won by the row over the column. */
  SB.h2h = function (c) {
    var rt = (c.rating && c.rating.players) || {}, names = Object.keys(c.players).sort(function (a, b) { return (rt[b] ? rt[b].rating : -1) - (rt[a] ? rt[a].rating : -1); });
    var games = SB.games.filter(function (g) { return g.cohort === c.cohort; });
    var thead = el('thead', null, el('tr', null, el('td'), names.map(function (m) { return el('th', { scope: 'col', title: nm(m) }, SB.html('span', SB.emblem(m)), el('span', { class: 'sr' }, nm(m))); })));
    var body = el('tbody', null, names.map(function (a) {
      return el('tr', null, el('th', { scope: 'row' }, SB.html('span', SB.who(a))), names.map(function (b) {
        if (a === b) return el('td', { class: 'h2h-self', 'aria-label': 'same model' }, '·');
        var gs = games.filter(function (g) { return (g.p1 === a && g.p2 === b) || (g.p1 === b && g.p2 === a); });
        if (!gs.length) return el('td', { class: 'h2h-none' }, '–');
        var w = 0, l = 0, d = 0, t = 0, e = 0; gs.forEach(function (g) { var r = SB.resultFor(g, a); if (r === 'W') w++; else if (r === 'L') l++; else if (r === 'D') d++; else if (r === 'T') t++; else e++; });
        var extra = (d ? d + ' draw' + (d > 1 ? 's' : '') : '') + (t ? (d ? ', ' : '') + t + ' timeout' + (t > 1 ? 's' : '') : '') + (e ? ', ' + e + ' failed' : '');
        return el('td', { class: 'h2h-cell' + (w > l ? ' hi' : '') }, el('b', null, w + '–' + l), extra ? el('small', null, extra) : null);
      }));
    }));
    return el('div', { class: 'table-scroll', tabindex: '0', role: 'region', 'aria-label': 'Head to head for ' + c.cohort }, el('table', { class: 'grid h2h' }, thead, body));
  };

  function arenaCohort(c, open) {
    var pilot = c.cohort === SB.HEADLINE;
    var det = el('details', { class: 'cohort', open: open ? '' : null }, el('summary', null, (pilot ? 'Frontier pilot · ' : '') + c.cohort + ' · ' + c.games.started + ' started, ' + c.games.finished + ' finished'));
    det.append.apply(det, [SB.arenaBoard(c, { onModel: SB.modelDialog })].concat(SB.arenaNotes(c).filter(Boolean)));
    det.append(SB.html('h3', 'Head to head', 'sub'), SB.h2h(c),
      el('p', { class: 'ev' }, 'Each cell: finished games the row model won – games the column model won. Timeouts and draws are listed under the score; a timeout is never a draw.'),
      el('details', { class: 'more' }, el('summary', null, 'Pair by pair (' + c.pairs.total + ')'), SB.pairsTable(c)));
    if (pilot) {
      var L = R_().legacy_pilot, rows = Object.keys(L.original_elo.ratings).map(function (m) { return [nm(m), String(L.original_elo.ratings[m]), String(L.players[m].wins), String(L.players[m].losses), String(L.players[m].unfinished)]; });
      det.append(el('details', { class: 'more' }, el('summary', null, 'Legacy pilot (unpaired): the original Elo'),
        el('p', null, 'Shown as first published, not re-rated. Original Elo was fitted over the seven games that ended in a lord’s death; the five timeouts carry no score, and pairs were not required to finish. Use the paired ratings above instead.'),
        table('Legacy pilot Elo', ['Model', 'Original Elo', 'Wins', 'Losses', 'Unfinished'], rows)));
    }
    return det;
  }
  function R_() { return SB.R; }

  SB.renderArena = function (P) {
    P.append(el('p', { class: 'band-intro' }, 'Arena is language model against language model. Only paired, same-seed seat swaps in which both legs finished and verified are rated: ratings are Bradley–Terry with 95% bootstrap intervals over pairs, anchored at 1000 per cohort. Timeouts, failures and budget stops are counted, never rated.'));
    var cohorts = SB.R.arena.slice().sort(function (a, b) { return (b.cohort === SB.HEADLINE) - (a.cohort === SB.HEADLINE); });
    cohorts.forEach(function (c, i) { P.append(arenaCohort(c, i === 0)); });
    P.append(el('p', { class: 'ev' }, el('b', null, 'Evidence: '), 'E-B2-01 (results.json, summary), E-B1-01, E-B1-07 for cost bases.'));
  };

  var CAMPAIGN_NOTES = { 'post-pr10-siege-check': 'Four games, seed 1, after the siege-site fix; see finding F2. No replay is published for these games. The replay of run-159 alone is documented as divergent on today’s engine (E-B3-05). The results file’s cost here is an upper-bound charge; OpenRouter billed $8.27 for the cohort (E-B1-07).' };
  function campaignPips(c, r) {
    const games = SB.games.filter(g => g.cohort === c.cohort && g.lord === r.lord && g.p1 === r.model).reverse();
    const results = games.map(g => SB.resultFor(g,r.model));
    return el('span', {class:'pips', role:'img', 'aria-label': results.map(k => SB.resultWord[k]).join(', ')},
      games.map((g,i) => el('i', {class:'pip pip-' + results[i].toLowerCase(), title:g.run + ' · ' + SB.resultWord[results[i]]})));
  }
  SB.renderCampaign = function (P) {
    P.append(el('p', { class: 'band-intro' }, 'Campaign is a language model against the game’s built-in CPU lords, from saved runs only. Rows are counts by model and lord, with the seeds played. No ratings or intervals are computed: most rows are one to three games, so read them as descriptions. A win by lord-health tiebreak is shown separately from a lord kill.'));
    P.append(SB.html('div', '<span><i class="pip pip-w"></i>Won</span><span><i class="pip pip-d"></i>Drew</span><span><i class="pip"></i>Lost</span><span><i class="pip pip-e"></i>Technical failure</span>', 'legend'));
    SB.R.campaign.forEach(function (c, i) {
      var rows = c.rows.map(function (r) { return [SB.html('span',SB.who(r.model)), SB.lordName(r.lord), campaignPips(c,r), r.seeds.join(', '), String(r.started), String(r.finished), String(r.wins), String(r.draws), String(r.losses), String(r.outcomes.lord_dead), String(r.outcomes.lord_health), String(r.timeout), String(r.error), usd(r.cost_total)]; });
      P.append(el('details', { class: 'cohort', open: i === 0 ? '' : null }, el('summary', null, c.cohort + ' · ' + c.games.started + ' started, ' + c.games.finished + ' finished' + (c.games.error ? ', ' + c.games.error + ' failed' : '')),
        SB.status(c.games), el('p', { class: 'status' }, SB.outcomes(c.games.outcomes)),
        table('Campaign rows for ' + c.cohort, ['Model', 'Lord', 'Starts by run number', 'Seeds', 'Started', 'Finished', 'Wins', 'Draws', 'Losses', 'Lord dead', 'Lord-health tiebreak', 'Timeouts', 'Failures', 'Cost'], rows),
        CAMPAIGN_NOTES[c.cohort] ? el('p', { class: 'ev' }, CAMPAIGN_NOTES[c.cohort]) : null, SB.cost(c.efficiency)));
    });
    P.append(el('p', { class: 'ev' }, el('b', null, 'Evidence: '), 'E-B2-01, E-B1-07, E-B4-04.'));
  };

  /* The dialog behind a leaderboard row: that model's started games in the cohort, each linking to its match page. */
  SB.modelDialog = function (m, c) {
    var rt = (c.rating && c.rating.players) || {}, r = rt[m];
    var games = SB.games.filter(function (g) { return g.cohort === c.cohort && (g.p1 === m || g.p2 === m); }).sort(function (a, b) { return a.num - b.num; });
    var body = el('div');
    body.append(el('p', null, c.cohort + ' · ' + games.length + ' started games · ' + c.players[m].rated_games + ' rated games · not yet separated. ' + SB.onePair(c) + (r ? ' · rating ' + SB.r0(r.rating) + (m === c.rating.anchor ? ' (anchor)' : ' (95% interval ' + SB.r0(r.low) + '–' + SB.r0(r.high) + ')') : ' · not rated')));
    games.forEach(function (g) {
      var seat = g.p1 === m ? 1 : 2, opp = seat === 1 ? 2 : 1, res = SB.resultFor(g, m);
      body.append(el('div', { class: 'line' }, el('span', null, 'vs ' + SB.seatName(g, opp) + ' · seat ' + seat + ' · ' + g.slices + ' slices · ' + usd(g.cost)), el('span', null, el('span', { class: 'form' }, el('span', { class: res, title: SB.resultWord[res] }, res)), ' ', SB.html('a', 'Open ' + g.run, null))));
      body.lastChild.querySelector('a').href = SB.matchUrl(g.run);
    });
    body.append(el('small', null, 'W won · L lost · T wall-clock timeout (never a draw, never rated) · D draw · E technical failure.'));
    SB.openDialog(SB.who(m), body);
  };

  /* ----- findings (v1 renderFindings): the html strings in findings.json are trusted copy ----- */
  SB.fixLinks = function (node) { // v1 links are relative to /stronghold-bench/; point them at this site
    SB.$$('a[href]', node).forEach(function (a) {
      var h = a.getAttribute('href');
      if (h.indexOf('replays/') === 0) a.setAttribute('href', SB.base + h);
      else if (h === '#evidence') a.setAttribute('href', SB.matchUrl('run-181', '#evidence'));
      a.removeAttribute('target');
    });
    return node;
  };
  var adj = function (h) { return String(h).replace('A slice is one 200-tick turn', 'A slice normally lasts 200 ticks and can end sooner').replace('the hero match leg 1', 'Terra vs Sonnet leg 1 (<a href="match.html?id=run-181">run-181</a>)').replace('the results tabs', 'the <a href="standings.html">Standings</a> tables'); };
  SB.findingEl = function (f, d) {
    var id = f.id.toLowerCase(), a = el('article', { class: 'finding', 'aria-labelledby': 'f-' + id });
    a.append(el('h2', { id: 'f-' + id }, el('span', { class: 'id' }, f.id), f.title));
    if (f.lead_html) a.append(SB.html('div', adj(f.lead_html), 'lead'));
    var ul = el('ul'); f.bullets_html.forEach(function (b) { ul.append(SB.html('li', adj(b))); }); a.append(ul);
    if (f.table_html) a.append(SB.html('div', f.table_html).firstElementChild);
    if (f.limits_html) a.append(SB.html('p', adj(f.limits_html), 'limits'));
    if (a.querySelector('a[href^="replays/"]')) a.querySelector('h2').after(SB.html('p', f.caveat_html || d.replay_caveat_html || '<b>REPLAY-SAME (unauthenticated original).</b> No signing key was retained, so the logs\' MACs were not checked. <a href="#evidence">What that means</a>', 'ev caveat'));
    a.append(SB.html('p', '<b>Evidence:</b> ' + f.evidence.join(', '), 'ev'));
    return SB.fixLinks(a);
  };
  SB.renderFindings = function (box) {
    var d = SB.D.findings;
    box.append(SB.html('p', adj(d.intro_html), 'callout'));
    d.items.forEach(function (f) { box.append(SB.findingEl(f, d)); });
    SB.fixLinks(box);
  };
})();

