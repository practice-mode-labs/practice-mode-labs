/* One match: replay (v1 viewer pages in an iframe, #s= deep links), outcome, pair and verification from results.json,
   the game's highlight clips, and the findings that cite it. Nothing here is invented: where a fact is not in the
   saved record, the page says so. */
(function () {
  'use strict';
  var SB = window.SB, el = SB.el, esc = SB.esc, nm = SB.nm, usd = SB.usd, $ = SB.$;
  const params = new URLSearchParams(location.search);
  const id = params.has('id') ? params.get('id') : 'run-181';
  const g = params.getAll('id').length <= 1 && /^run-[0-9]{3}$/.test(id) && Object.hasOwn(SB.gameById, id) ? SB.gameById[id] : null;
  if (!g) {
    $('#title').textContent = 'Match not found';
    $('#summary').innerHTML = 'Run numbers look like run-181. <a class="link" href="' + SB.page('matches') + '">Browse all matches</a> to find one.';
    $('#found').hidden = true; return;
  }
  var c = SB.cohortOf(g.cohort), r = g.replay;
  document.title = SB.seatName(g, 1) + ' v ' + SB.seatName(g, 2) + ', ' + g.run + ': Stronghold Bench';
  $('#title').innerHTML = SB.who(g.p1, SB.seatName(g, 1)) + '<span class="v">v</span>' + SB.who(g.p2, SB.seatName(g, 2));
  $('#summary').textContent = SB.outcomeText(g) + ' ' + g.slices + ' slices on scenario ' + g.scenario + ', seed ' + g.seed + '.';
  var fact = function (k, v) { return '<div><dt>' + k + '</dt><dd>' + v + '</dd></div>'; };
  $('#facts').innerHTML = fact('Run', g.run) + fact('Track', g.track === 'arena' ? 'Arena' : 'Campaign (CPU lord ' + SB.lordName(g.lord) + ')') + fact('Cohort', esc(g.cohort)) + fact('Cost', usd(g.cost)) + fact('Requests', SB.int(g.requests));


  /* ----- replay ----- */
  var HERO = [['12', 'peace ends, attacks can land'], ['14', "Sonnet's lord first damaged"], ['19', 'Sonnet has lost 17 units'], ['76', "Sonnet's army reaches 0"], ['123', 'lord damage clip'], ['135', "Sonnet's lord killed"]];
  var KIND = { 'lord-kill': 'lord killed', 'lord-damage': 'lord damaged', siege: 'siege engine', breach: 'breach' };
  var root = $('#replay-root'), tools = $('#replay-tools');
  if (r) {
    var url = SB.replayUrl(r.stem), h = /^#s=\d+$/.test(location.hash) ? location.hash : '';
    tools.append(el('a', { class: 'control', href: url }, 'Open the full replay page (unauthenticated original)'));
    var moments = g.run === 'run-181' ? HERO : r.clips.map(function (k) { return [String(k.slice), KIND[k.kind]]; });
    root.append(el('p', { class: 'matchline' }, SB.html('span', '<span class="chip c1" aria-hidden="true"></span>Seat 1: ' + esc(SB.seatName(g, 1)) + ' &nbsp;vs&nbsp; <span class="chip c2" aria-hidden="true"></span>Seat 2: ' + esc(SB.seatName(g, 2)) + ' · ' + esc(g.scenario) + ', seed ' + g.seed + ' · both players are language models (no scripted bots)')));
    root.append(el('p', { class: 'ev', style: 'margin:0 0 4px' }, SB.html('span', '<b>Jump to a moment</b>' + (g.run === 'run-181' ? ' (each link cites evidence E-B4-02):' : ' (the slices of this game’s highlight clips):'))));
    root.append(el('ul', { class: 'moments', 'aria-label': 'Key moments in this match' }, moments.map(function (m) { return el('li', null, SB.html('a', '<b>s' + m[0] + '</b> ' + esc(m[1]))); })));
    SB.$$('.moments li a', root).forEach(function (a, i) { a.href = url + '#s=' + moments[i][0]; a.target = 'replay-frame'; });
    root.append(el('div', { class: 'replay-wrap' }, el('iframe', { name: 'replay-frame', id: 'replay-frame', src: url + h, title: 'Interactive replay: ' + SB.seatName(g, 1) + ' (seat 1) vs ' + SB.seatName(g, 2) + ' (seat 2), ' + r.stem })));
    root.append(SB.html('p', 'Replay verdict: REPLAY-SAME (unauthenticated original): the replay matches the saved log, but the log itself is not authenticated. <a href="#evidence" data-evidence>What that means</a>. The 2.5D map shows orders and outcomes only; no model reasoning is included. Space plays or pauses, arrow keys step.', 'replay-note'));
    var fr = $('#replay-frame');
    fr.addEventListener('load', function () { try { fr.contentDocument.documentElement.dataset.theme = SB.skin === 'fable' ? 'dark' : 'light'; } catch (_) {} });
    // WebKit suspends rendering when the viewer is below the fold.
    const revealReplay = () => fr.scrollIntoView({ block: 'center' });
    if (h) window.addEventListener('load', revealReplay, { once: true });
    document.addEventListener('click', function (e) {
      if (e.target.closest('a[target=replay-frame]')) revealReplay();
    });
  } else {
    tools.hidden = true;
    var why = g.run === 'run-159' ? 'The replay of this game diverged on today’s engine (E-B3-05), so there is no replay and no deep link.' : g.run === 'run-178' ? 'Run-178 has no recovered replay.' : 'No replay is published for this game. Six pilot games have one.';
    root.append(el('div', { class: 'card replay-none' }, el('h3', null, 'No replay for this game'), el('p', null, why + ' The facts below come from the saved run record.'), el('p', { class: 'ev' }, SB.html('span', '<a href="' + SB.base + 'replays/index.html">Replay library</a> · <a href="' + SB.page('matches') + '?result=replay">games that have a replay</a>'))));
  }

  /* ----- evidence cards ----- */
  var ev = $('#evidence-root'), card = function (title, dl, evid, wide) { return el('div', { class: 'card' + (wide ? ' wide' : '') }, el('h3', null, title), dl, evid ? SB.html('p', '<b>Evidence:</b> ' + evid, 'ev') : null); };
  var facts = function (rows) { return el('dl', { class: 'facts' }, rows.map(function (x) { return [el('dt', null, x[0]), SB.html('dd', x[1])]; })); };
  var basis = (c.efficiency.cost_basis || []).join('; ');
  ev.append(card('Outcome', facts([['Result', esc(SB.outcomeText(g))], ['Run', g.run + ', scenario <span class="mono">' + esc(g.scenario) + '</span>, seed ' + g.seed], ['Length', g.slices + ' slices, ' + SB.int(g.requests) + ' requests'],
    ['Cost', usd(g.cost) + '. Basis for this cohort: ' + esc(basis) + '. Cost counts every started game, finished or not.'], ['Log SHA-256', '<span class="mono">' + g.log_sha256 + '</span>']]), 'E-B1-01 (run record), E-B1-04 (log hash re-checked against the manifest)'));

  if (g.track === 'arena') {
    var p = g.pair, rt = c.rating && c.rating.players || {}, rows = [];
    if (p && p.legs.length === 1) {
      rows.push(['Pair', g.run + ' (this game). No return leg was recorded.']);
      rows.push(['Rated?', 'No. ' + esc(p.why_not_rated) + '.']);
    } else if (p) {
      rows.push(['Pair', p.legs.map(function (run) { return run === g.run ? run + ' (this game)' : '<a href="' + SB.matchUrl(run) + '">' + run + '</a>'; }).join(' and ') + ': the same two models with seats swapped.']);
      rows.push(['Rated?', p.rated ? 'Yes. ' + esc(p.result.replace(/llm:\S+/g, nm)) + '. Both legs finished, so the pair is rated.' : 'No. ' + esc(p.why_not_rated || '') + '. A timeout is a wall-clock cutoff, never a draw, so this pair is not rated.']);
    }
    [g.p1, g.p2].forEach(function (m) {
      var x = rt[m];
      rows.push([esc(nm(m)), x ? 'Rating ' + SB.r0(x.rating) + (m === c.rating.anchor ? ' (the anchor, fixed at ' + c.rating.anchor_rating + ')' : ' (95% interval ' + SB.r0(x.low) + '–' + SB.r0(x.high) + ')') + ' · ' + c.players[m].rated_games + ' rated games in cohort ' + esc(c.cohort) : 'Not rated in cohort ' + esc(c.cohort) + ': no pair had both legs finish.']);
    });
    if (SB.onePair(c)) rows.push(['Uncertainty', SB.onePair(c)]);
    rows.push(['Arena', 'Not yet separated. Every sign test over pairs gives p = 1.']);
    var st = c.sign_tests.filter(function (s) { return (s.a === g.p1 && s.b === g.p2) || (s.a === g.p2 && s.b === g.p1); })[0];
    if (st) rows.push(['Sign test', nm(st.a) + ' vs ' + nm(st.b) + ': +' + st.positive + ' −' + st.negative + ' =' + st.ties + ', ' + SB.pv(st.p_value) + (st.p_value >= 1 ? '. Not yet separated.' : '.')]);
    ev.append(card('Paired seat swap and rating', facts(rows), 'E-B2-01 (pairing and ratings), E-B1-01'));
  } else {
    ev.append(card('Campaign game', facts([['Track', 'A language model against the game’s built-in CPU lord ' + SB.lordName(g.lord) + '. Campaign rows are counts by model and lord, with no ratings or intervals.'],
      ['Cohort', esc(g.cohort)]]), 'E-B2-01, E-B1-07, E-B4-04'));
  }
  var v = el('div', { class: 'card wide' }, el('h3', null, 'Verification and its limits'));
  if (r) {
    v.append(el('div', { class: 'verdict' }, 'REPLAY-SAME (unauthenticated original)'), el('p', null, 'No signing key was saved for this run, because it was signed with a throwaway key. So the saved log can be checked for consistency but not authenticated.'),
      el('div', { class: 'cards', style: 'margin-top:12px;gap:0 28px' }, SB.html('div', '<h4 style="margin-top:8px">What the check covers</h4><ul><li>The log\'s HMAC chain links, start pins, record shapes, slice sequence and MAC shape.</li><li>Every slice\'s fingerprint, tick, ticks run and outcome, compared with a fresh keyless replay of the game. They matched on all ' + g.slices + ' slices.</li></ul>'),
        SB.html('div', '<h4 style="margin-top:8px">What it does not cover</h4><ul><li>The MACs themselves were not checked, so the log is not authenticated.</li><li>That means the replay shows the saved records play out to the same game. It cannot show who produced those records or that they were never edited.</li></ul>')),
      SB.html('p', '<b>Evidence:</b> E-B3-01 (replay verdict), E-B1-04 (log hash re-checked against the manifest)', 'ev'));
    SB.$$('ul', v).forEach(function (u) { u.style.cssText = 'margin:6px 0 0 1.1em;list-style:disc'; });
  } else {
    v.append(el('p', null, why + ' The saved run record above is the evidence.'), SB.html('p', '<b>Evidence:</b> E-B1-01, E-B1-04', 'ev'));
  }
  ev.append(v);
  SB.$$('[data-evidence]').forEach(function (a) { a.addEventListener('click', function () { setTimeout(function () { $('#evidence').focus({ preventScroll: true }); }, 0); }); });

  /* ----- clips ----- */
  var CAP = {
    'pilot-terra-sonnet-leg1-lord-kill-s135': "<b>Leg 1, slice 135:</b> Sonnet's lord (seat 2) is killed by Terra, ending a 136-slice game.",
    'pilot-terra-sonnet-leg1-lord-damage-s123': "<b>Leg 1, slice 123:</b> Sonnet's lord (seat 2) loses 54% of its health over slices 123–134 and is left at 1%.",
    'pilot-terra-sonnet-leg2-lord-kill-s43': "<b>Leg 2, slice 43:</b> seats swapped, same result. Terra (seat 2) kills Sonnet's lord (seat 1).",
    'pilot-terra-sonnet-leg2-lord-damage-s26': "<b>Leg 2, slice 26:</b> Sonnet's lord (seat 1) loses 71% of its health over slices 26–30 and is left at 27%.",
    'pilot-terra-sonnet-leg2-lord-damage-s32': "<b>Slice 32:</b> Sonnet's lord (seat 1) loses 2% more, 23% left.",
    'pilot-sonnet-deepseek-leg1-lord-kill-s44': "<b>Slice 44:</b> DeepSeek's lord (seat 2) killed.",
    'pilot-sonnet-deepseek-leg2-lord-kill-s33': "<b>Slice 33:</b> DeepSeek's lord (seat 1) killed.",
    'pilot-terra-deepseek-leg1-lord-damage-s38': "<b>Slice 38:</b> DeepSeek's lord (seat 2) loses 84% over slices 38–47.",
    'pilot-terra-deepseek-leg1-lord-kill-s48': "<b>Slice 48:</b> DeepSeek's lord (seat 2) killed.",
    'pilot-terra-kimi-leg2-lord-damage-s19': "<b>Slice 19:</b> Kimi's lord (seat 1) loses 66% over slices 19–29.",
    'pilot-terra-kimi-leg2-lord-damage-s68': "<b>Slice 68:</b> Kimi's lord (seat 1) loses 24% over slices 68–72.",
    'pilot-terra-kimi-leg2-lord-kill-s78': "<b>Slice 78:</b> Kimi's lord (seat 1) killed."
  };
  if (r && r.clips.length) {
    var cl = $('#clips'); cl.hidden = false;
    var box = el('div', { class: 'clips' });
    r.clips.forEach(function (k, i) {
      var cap = CAP[k.file.replace('.clip.mp4', '')] || '<b>Slice ' + k.slice + ':</b> ' + KIND[k.kind] + '.';
      box.append(el('figure', { class: 'clip' }, el('video', { controls: '', preload: 'metadata', playsinline: '', width: '960', height: '540', 'aria-describedby': 'cap' + i }, el('source', { src: SB.base + 'replays/clips/' + k.file, type: 'video/mp4' })),
        el('figcaption', { id: 'cap' + i }, SB.html('span', cap + ' <a href="' + SB.replayUrl(r.stem, '#s=' + k.slice) + '" target="replay-frame">Open in the replay</a>'))));
    });
    $('#clips-root').append(el('p', { class: 'band-intro' }, SB.html('span', 'Stronghold Bench puts models in the real game through a deterministic lockstep referee. These clips are real-game footage filmed from keyless replays of the saved logs (<span class="mono">REPLAY-SAME (unauthenticated original)</span>, E-B3-03), five seconds each, no sound.')), box);
  }

  /* ----- findings that cite this game ----- */
  // Explicit references (including parenthetical ranges) and named cohort analyses.
  const references = {
    F1: [175,176,177,178,179,180,181,182,183,184,185,186],
    F2: [156,157,158,159],
    F3: SB.games.map(game => game.num),
    F4: [175,176,179,181,197,198],
    F5: SB.games.filter(game => [SB.HEADLINE,'ladder-1212231927','post-pr10-siege-check'].includes(game.cohort)).map(game => game.num)
  };
  const hits = SB.D.findings.items.filter(f => references[f.id].includes(g.num));
  if (hits.length) {
    $('#findings-here').hidden = false;
    var fh = $('#fh-root');
    hits.forEach(function (f) { fh.append(el('p', { class: 'band-intro', style: 'margin:0 0 8px' }, SB.html('span', '<a href="' + SB.page('findings') + '#f-' + f.id.toLowerCase() + '"><b>' + f.id + '</b> ' + esc(f.title) + '</a>'))); });
    fh.append(el('p', { class: 'ev' }, 'These findings cover this run or its cohort. Some report only aggregate counts.'));
  }

  /* ----- neighbours ----- */
  var i = SB.games.indexOf(g), newer = SB.games[i - 1], older = SB.games[i + 1], pg = $('#pager');
  if (older) pg.append(el('a', { class: 'control', href: SB.matchUrl(older.run) }, 'Earlier run ' + older.run));
  if (newer) pg.append(el('a', { class: 'control', href: SB.matchUrl(newer.run) }, 'Later run ' + newer.run));
})();
