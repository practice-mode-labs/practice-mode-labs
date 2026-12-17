/* Shared pieces: real data shaping, names, emblems, dialog, menu. Everything shown comes from window.SBDATA,
   which is data/results.json, findings.json, skills.json and the replay library list, nothing else. */
(function () {
  'use strict';
  var D = window.SBDATA, R = D.results, root = document.documentElement;
  var SB = window.SB = { D: D, R: R, skin: root.dataset.skin, base: root.dataset.base || '', pages: root.dataset.pages || '' };
  SB.$ = function (s, r) { return (r || document).querySelector(s); };
  SB.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  SB.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  SB.el = function (t, a) {
    var n = document.createElement(t), k = Array.prototype.slice.call(arguments, 2);
    if (a) Object.keys(a).forEach(function (x) { var v = a[x]; if (x === 'class') n.className = v; else if (v !== false && v != null) n.setAttribute(x, v); });
    (function add(list) { list.forEach(function (c) { if (c == null || c === false) return; if (Array.isArray(c)) add(c); else n.append(c.nodeType ? c : document.createTextNode(c)); }); })(k);
    return n;
  };
  SB.html = function (t, h, c) { var n = SB.el(t, c ? { class: c } : null); n.innerHTML = h; return n; };
  SB.page = function (name) { return SB.pages + name + '.html'; };
  SB.replayUrl = function (stem, hash) { return SB.base + 'replays/' + stem + '.html' + (hash || ''); };
  SB.matchUrl = function (run, hash) { return SB.page('match') + '?id=' + run + (hash || ''); };

  /* ----- formatting, copied from the v1 page ----- */
  var NAMES = { 'llm:openai/gpt-6.1-terra': 'GPT-6.1 Terra', 'llm:anthropic/claude-sonnet-5.5': 'Claude Sonnet 5.5', 'llm:deepseek/deepseek-v4-pro': 'DeepSeek V4 Pro', 'llm:moonshotai/kimi-k3.1-pro': 'Kimi K3.1 Pro' };
  Object.assign(NAMES, {
    'llm:google/gemma-4-26B-A4B-it':'Gemma 4 26B A4B IT',
    'llm:openai/gpt-oss-120b':'GPT-OSS 120B',
    'llm:deepseek/deepseek-v4.1-flash-1017':'DeepSeek V4.1 Flash 1017',
    'llm:z-ai/glm-5.3-flash':'GLM 5.3 Flash',
    'llm:Qwen/Qwen3.8-Flash-Next-FP8':'Qwen3.8 Flash Next FP8',
    'llm:Qwen/Qwen4-35B-A3B-FP8':'Qwen4 35B A3B FP8',
    'llm:Qwen/Qwen3.8-27B-FP8':'Qwen3.8 27B FP8'
  });
  SB.nm = function (m) { return NAMES[m] || String(m).split('/').pop(); };
  SB.r0 = function (x) { var f = Math.floor(x), d = x - f; return d > .5 ? f + 1 : d < .5 ? f : (f % 2 ? f + 1 : f); }; // round half to even, as v1 does
  SB.usd = function (n) { return n == null ? '—' : '$' + Number(n).toFixed(2); };
  SB.int = function (n) { return n == null ? '—' : Number(n).toLocaleString('en-US'); };
  SB.pv = function (p) { return p == null ? '—' : ('p = ' + (p >= 1 ? '1' : Number(p).toPrecision(2))); };
  SB.slug = function (m) { return String(m).replace(/^llm:/, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase(); };
  SB.lordName = function (l) { return l ? l.charAt(0).toUpperCase() + l.slice(1) : ''; };

  /* ----- models and emblems ----- */
  var keys = {};
  R.arena.forEach(function (c) { Object.keys(c.players).forEach(function (m) { keys[m] = 1; }); });
  R.campaign.forEach(function (c) { c.rows.forEach(function (r) { keys[r.model] = 1; }); });
  SB.models = Object.keys(keys).sort();
  SB.emblem = function (m) {
    if (m === 'cpu') return window.SBART.lord;
    var i = SB.models.indexOf(m); if (i < 0) i = 0;
    return SB.skin === 'fable' ? window.SBART.fableShield(i) : window.SBART.shield(i);
  };
  SB.who = function (m, label) { return '<span class="who' + (m === 'cpu' ? ' cpu' : '') + '">' + SB.emblem(m) + '<span class="who-name">' + SB.esc(label || SB.nm(m)) + '</span></span>'; };

  /* ----- every started game, one shape ----- */
  var pairOf = {};
  R.arena.forEach(function (c) { c.pairs.list.forEach(function (p) { p.legs.forEach(function (run) { pairOf[run] = { pair: p, cohort: c.cohort }; }); }); });
  var games = [];
  R.arena.forEach(function (c) { c.games_list.forEach(function (g) { games.push(Object.assign({ track: 'arena', cohort: c.cohort }, g)); }); });
  R.campaign.forEach(function (c) { c.games_list.forEach(function (g) { games.push(Object.assign({ track: 'campaign', cohort: c.cohort }, g)); }); });
  var replayByRun = {};
  D.replays.forEach(function (r) { if (r.run) replayByRun[r.run] = r; });
  games.forEach(function (g) {
    g.lord = g.track === 'campaign' ? g.scenario.split('-')[1] : null;
    g.pair = pairOf[g.run] ? pairOf[g.run].pair : null;
    g.replay = replayByRun[g.run] || null;
    g.num = parseInt(g.run.replace('run-', ''), 10);
  });
  games.sort(function (a, b) { return b.num - a.num; });
  SB.games = games;
  SB.gameById = Object.create(null); games.forEach(function (g) { SB.gameById[g.run] = g; });
  SB.seatName = function (g, s) { var m = s === 1 ? g.p1 : g.p2; return m === 'cpu' ? 'CPU lord ' + SB.lordName(g.lord) : SB.nm(m); };
  SB.resultFor = function (g, m) { // W / L / D / T / E for model m in game g
    if (g.status === 'timeout') return 'T';
    if (g.status === 'error') return 'E';
    if (g.status !== 'finished') return 'E';
    if (g.winner == null) return 'D';
    return (g.winner === 1 ? g.p1 : g.p2) === m ? 'W' : 'L';
  };
  SB.resultWord = { W: 'won', L: 'lost', D: 'draw', T: 'wall-clock timeout, no result', E: 'technical failure, no result' };
  SB.outcomeText = function (g) {
    if (g.status === 'timeout') return 'Wall-clock timeout: no result. A timeout is never a draw and is never rated.';
    if (g.status === 'error') return 'Technical failure: no result.';
    if (g.status !== 'finished') return 'Stopped: no result.';
    if (g.winner == null) return 'Draw.';
    return SB.seatName(g, g.winner) + ' won (seat ' + g.winner + '), ' + (g.outcome === 'lord_dead' ? 'lord dead' : g.outcome === 'lord_health' ? 'on the lord-health tiebreak' : g.reason || g.outcome) + '.';
  };
  SB.formChips = function (list, m) { // list of games in play order
    var wk = { W: 'won', L: 'lost', D: 'drew', T: 'timed out', E: 'failed' }, c = { W: 0, L: 0, D: 0, T: 0, E: 0 };
    var chips = list.map(function (g) { var r = SB.resultFor(g, m); c[r]++; return SB.el('span', { class: r, title: g.run + ': ' + SB.resultWord[r] }, r); });
    var label = Object.keys(c).filter(function (k) { return c[k]; }).map(function (k) { return c[k] + ' ' + wk[k]; }).join(', ');
    return SB.el('span', { class: 'form', role: 'img', 'aria-label': label || 'no games' }, chips);
  };
  SB.cohortOf = function (name) { return R.arena.concat(R.campaign).filter(function (c) { return c.cohort === name; })[0]; };
  SB.HEADLINE = 'pvp-4model-bench-v2';

  /* ----- one dialog for the whole page (opened by pills and model rows) ----- */
  SB.openDialog = function (title, body) {
    var d = SB.$('dialog');
    if (!d) {
      d = SB.el('dialog', { 'aria-labelledby': 'dialog-title' }, SB.el('div', { class: 'dialog-head' }, SB.el('h2', { id: 'dialog-title' }),
        SB.html('button', '×', 'plain'), null), SB.el('div', { id: 'detail' }));
      d.querySelector('button').setAttribute('aria-label', 'Close'); d.querySelector('button').type = 'button';
      d.querySelector('button').addEventListener('click', function () { d.close(); });
      d.addEventListener('click', function (e) {
        if (e.target !== d) return;
        var r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
      });
      document.body.append(d);
    }
    SB.$('#dialog-title', d).innerHTML = title;
    var det = SB.$('#detail', d); det.replaceChildren(); if (typeof body === 'string') det.innerHTML = body; else det.append(body);
    if (!d.open) d.showModal(); d.scrollTop = 0;
  };
  SB.closeDialog = function () { var d = SB.$('dialog'); if (d && d.open) d.close(); };

})();
SB.onePair = c => c.pairs.rated === 1 ? 'Only one pair was rated. Resampling it repeats the same estimate, so the interval cannot show uncertainty.' : '';
