/* Matches: every started game from results.json, with the Fable filters (track, model, scenario, result). */
(function () {
  'use strict';
  var SB = window.SB, esc = SB.esc, form = SB.$('#filters'), list = SB.$('#list'), count = SB.$('#count'), more = SB.$('#more'), PAGE = 40, shown = PAGE;
  SB.models.forEach(function (m) { form.model.insertAdjacentHTML('beforeend', '<option value="' + SB.slug(m) + '">' + esc(SB.nm(m)) + '</option>'); });
  var scen = {}; SB.games.forEach(function (g) { scen[g.scenario] = 1; });
  Object.keys(scen).sort().forEach(function (k) { form.scenario.insertAdjacentHTML('beforeend', '<option value="' + k + '">' + esc(k) + '</option>'); });
  var params = new URLSearchParams(location.search);
  ['track', 'model', 'scenario', 'result'].forEach(function (k) { var v = params.get(k); if (v && Array.from(form[k].options).some(o => o.value === v)) form[k].value = v; });

  function resultKind(g) { return g.status === 'timeout' ? 'timeout' : g.status === 'error' || g.status === 'stopped' ? 'error' : g.winner == null ? 'draw' : 'decided'; }
  function filtered() {
    var f = { track: form.track.value, model: form.model.value, scenario: form.scenario.value, result: form.result.value };
    return SB.games.filter(function (g) {
      if (f.track && g.track !== f.track) return false;
      if (f.scenario && g.scenario !== f.scenario) return false;
      var seat = 0;
      if (f.model) { seat = SB.slug(g.p1) === f.model ? 1 : SB.slug(g.p2) === f.model ? 2 : 0; if (!seat) return false; }
      var k = resultKind(g);
      if (f.result === 'draw' || f.result === 'timeout' || f.result === 'error') return k === f.result;
      if (f.result === 'replay') return !!g.replay;
      if (f.result === 'won') return k === 'decided' && g.winner === seat;
      if (f.result === 'lost') return k === 'decided' && g.winner !== seat;
      return true;
    });
  }
  function row(g) {
    function side(s) {
      var m = s === 1 ? g.p1 : g.p2, cls = g.winner == null ? '' : g.winner === s ? ' side-won' : ' side-lost';
      return '<span class="side' + cls + '">' + SB.who(m, SB.seatName(g, s)) + (g.winner === s ? '<span class="won">won</span>' : '') + '</span>';
    }
    var k = resultKind(g), tag = k === 'draw' ? '<span class="drawn">draw</span>' : k === 'timeout' ? '<span class="drawn">timeout, no result</span>' : k === 'error' ? '<span class="drawn">failed, no result</span>' : '';
    var how = k === 'decided' ? (g.outcome === 'lord_dead' ? 'lord dead' : 'lord-health tiebreak') : '';
    return '<a class="match" href="' + SB.matchUrl(g.run) + '"><span class="match-id">' + g.run + '</span><span class="match-sides">' + '<span class="first-seat">' + side(1) + '<span class="v">v</span></span>' + side(2) + tag + '</span>' +
      '<span class="match-meta"><span>' + (g.track === 'arena' ? 'Arena' : 'Campaign') + ' · ' + esc(g.scenario) + ' · seed ' + g.seed + (how ? ' · ' + how : '') + '</span>' + (g.replay ? '<span class="drawn">replay</span>' : '') + '</span>' +
      '<span class="match-len">' + g.slices + ' slices</span></a>';
  }
  function render() {
    var needs = (form.result.value === 'won' || form.result.value === 'lost') && !form.model.value;
    var rows = needs ? [] : filtered();
    if (needs) list.innerHTML = '<div class="empty"><p><strong>Pick a model first.</strong></p><p class="quiet">Won and lost are counted from one model’s side. Choose a model in the filter above.</p></div>';
    else if (!rows.length) list.innerHTML = '<div class="empty"><p><strong>No matches fit these filters.</strong></p><p><button class="btn btn-line" type="button" id="reset">Clear the filters</button></p></div>';
    else list.innerHTML = rows.slice(0, shown).map(row).join('');
    count.textContent = needs ? '' : 'Showing ' + SB.int(Math.min(shown, rows.length)) + ' of ' + SB.int(rows.length);
    var left = rows.length - shown; more.hidden = needs || left <= 0; if (left > 0) more.textContent = 'Show ' + Math.min(PAGE, left) + ' more';
    var q = new URLSearchParams(); ['track', 'model', 'scenario', 'result'].forEach(function (k) { if (form[k].value) q.set(k, form[k].value); });
    var qs = q.toString(); try { history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '')); } catch (e) {}

  }
  form.addEventListener('change', function () { shown = PAGE; render(); });
  form.addEventListener('submit', function (e) { e.preventDefault(); });
  more.addEventListener('click', function () { shown += PAGE; render(); });
  list.addEventListener('click', function (e) { if (e.target.id === 'reset') { form.reset(); shown = PAGE; render(); form.track.focus(); } });
  render();
})();
