/* Pixel sprites from the Astra round-3 home (original art, drawn on a one-unit grid), reduced to what the merged site uses.
   shield(index) covers 11 models: the first 8 are Astra's own; 8-10 reuse three of its emblems in new colours.
   fableShield(index) is the Fable round-3 heraldic shield. */
(function () {
  var sprite = function (rows, palette) {
    var colors = Object.assign({ k: '#302633', w: '#fff9d8', y: '#ffd760', a: '#e99a32', b: '#98522e', r: '#cf3526', d: '#81232c', g: '#47835a', f: '#98bc64', s: '#8da3ba', t: '#526079', h: '#dce9ee' }, palette || {});
    var paths = {};
    rows.forEach(function (row, y) { Array.prototype.forEach.call(row, function (p, x) { if (colors[p]) paths[p] = (paths[p] || '') + 'M' + x + ' ' + y + 'h1v1h-1z'; }); });
    return '<svg class="shield" aria-hidden="true" focusable="false" viewBox="0 0 ' + Math.max.apply(null, rows.map(function (r) { return r.length; })) + ' ' + rows.length + '" shape-rendering="crispEdges">' +
      Object.keys(paths).map(function (k) { return '<path fill="' + colors[k] + '" d="' + paths[k] + '"/>'; }).join('') + '</svg>';
  };
  var sprites = {
    trophy: sprite(['...kkkkkkkkkk...', '...kwyyyyyyak...', '.kkkwayyyyaakkk.', 'kyykwwyyyyaakyyk', 'kykkwyyyyyaakkyk', 'kakkwyyyyaaakkak', '.kakyyyyyaaakak.', '..kkayyyyaabkk..', '....kayyyaak....', '.....kayaak.....', '......kyak......', '......kyak......', '.....kayyakk....', '....kkkkkkkk....', '...kbbbyybbbk...', '...kkkkkkkkkk...']),
    helmet: sprite(['......kkkkk.....', '....kkrrrrdkk...', '...krrrdddrddk..', '...krdk..kdddk..', '...kdk.kk.kddk..', '...kk.kayk.kk...', '....kkhhsskk....', '...khhwwhsstk...', '..khhhhhhssstk..', '..khhssssstttk..', '..kttkkkkkkkkk..', '..khtkkkkykkk...', '..khhtsssysstk..', '...kssttstttk...', '....kkttsttk....', '......kkkkk.....']),
    swords: sprite(['kk............kk', 'khkk........kkhk', '.kwhk......khhk.', '.kshhk....khhsk.', '..kshhk..khhsk..', '...kshhkkhhsk...', '....kshhhwsk....', '.....kshhsk.....', '..kk.khhsskk.kk.', '..kykhhskhskkyk.', '...kyhsk.khyak..', '...kkyak.kyakk..', '..kbkkak.kakbbk.', '.kbk..kk.kk.kbbk', 'kyk..........kyk', 'kk............kk']),
    map: sprite(['.....k..........', '...kkykk...kkk..', '.kkyywwykkkywyk.', 'kywwywyyaywwyyk.', 'kyfgfywyaywrryk.', 'kygggyfyaywwryk.', 'kyfggyfyayrrwyk.', 'kywygyfyaywwyyk.', 'kywwywwyaywggyk.', 'kywryyywayfggyk.', 'kyrrrwwyaywfyyk.', 'kywryykkyywykk..', 'kyyykk..kkkyk...', '.kkk......kk....'], { k: '#56362a', y: '#f6d487', a: '#cd944d' })
  };
  var emblems = [
    ['...X...', 'X..X..X', '.X.X.X.', 'XXXYXXX', '.X.X.X.', 'X..X..X', '...X...'], ['..XXX..', '.X...X.', 'X.XXX.X', 'X.X.X.X', 'X.XXX.X', '.X...X.', '..XXX..'],
    ['...X...', '...X...', '..XXX..', 'XXXYXXX', '..XXX..', '...X...', '...X...'], ['.....XX', '.XX.XX.', 'X..XX.X', 'X.XX..X', 'XXX...X', '.X...X.', 'X.XXX..'],
    ['.....X.', 'XX..XXX', '.XX..X.', 'XXXXXXX', '.XXXXX.', '..XXX..', '.......'], ['X..X..X', 'XX.X.XX', 'X.XXX.X', '.XXXXX.', '..XXX..', '...X...', '...X...'],
    ['...X...', '..XXX..', 'XX...XX', '.X.X.X.', '.X...X.', 'X.XXX.X', '...X...'], ['.......', 'XX...XX', 'XXX.XXX', 'XXXXXXX', 'XX.X.XX', 'XX...XX', '.......']
  ];
  var palettes = ['ff9a54 dc5028 932429 fff6bc', '69dcc0 158375 0c494f e2ffec', '9dc2ff 4261d9 28278b ffffee', 'adb3c2 444955 212431 fff9da', '81cefb 237bc7 124077 e6f8ff', 'ff9175 b63240 771e3c ffe197', 'cdb7ff 754bb8 421b85 fff2f8', 'ffe07f d78216 97391b fff8ba',
    'b8eba0 4ea64a 1f5a2c f4ffe8', 'ffc3df d44a8e 8a1f58 fff0f8', 'dcc2a0 8a6240 4a3320 fff3e0'];
  var shield = function (i) {
    var p = palettes[i % palettes.length].split(' ').map(function (v) { return '#' + v; });
    var grid = ['.....kkkkk.....', '..kkklllllkkk..', 'kklllmmmmmlsskk', 'klmmmmmmmmmmssk', 'klmmmmmmmmmmssk', 'klmmmmmmmmmmssk', 'klmmmmmmmmmmssk', 'klmmmmmmmmmmssk', 'klmmmmmmmmmmssk', '.klmmmmmmmmssk.', '.klmmmmmmmmssk.', '..klmmmmmmssk..', '...klmmmmssk...', '....kkmsskk....', '......ksk......', '.......k.......'].map(function (r) { return r.split(''); });
    emblems[i % 8].forEach(function (row, j) { row.split('').forEach(function (c, x) { if (c !== '.') grid[j + 4][x + 4] = c; }); });
    return sprite(grid.map(function (r) { return r.join(''); }), { l: p[0], m: p[1], s: p[2], X: p[3], Y: '#ffde62', k: '#192338' });
  };
  /* Fable heraldic shield: field, ordinary, charge, from its tincture table */
  var T = { or: '#e6b341', argent: '#efe8d4', gules: '#cd4030', azure: '#4a78e6', vert: '#3f9160', sable: '#0d1330', purpure: '#8f58bd' };
  var ARMS = [['gules', 'chevron', 'or'], ['azure', 'saltire', 'or'], ['or', 'bend', 'sable'], ['gules', 'pale', 'argent'], ['purpure', 'cross', 'argent'], ['azure', 'fess', 'argent'],
    ['vert', 'pale', 'or'], ['argent', 'fess', 'gules'], ['purpure', 'chief', 'or'], ['sable', 'chevron', 'argent'], ['vert', 'bend', 'argent']];
  var n = 0;
  var fableShield = function (i) {
    var a = ARMS[i % ARMS.length], c = T[a[2]], f = T[a[0]], id = 'shd' + (++n), inner = '', o = 'M1 1h18v11c0 6-4 9.6-9 11-5-1.4-9-5-9-11z';
    switch (a[1]) {
      case 'pale': inner = '<rect x="7.2" y="0" width="5.6" height="24" fill="' + c + '"/>'; break;
      case 'fess': inner = '<rect x="0" y="7.4" width="20" height="5.6" fill="' + c + '"/>'; break;
      case 'chief': inner = '<rect x="0" y="0" width="20" height="7.6" fill="' + c + '"/>'; break;
      case 'bend': inner = '<path d="M0 0L20 23" stroke="' + c + '" stroke-width="5.4"/>'; break;
      case 'chevron': inner = '<path d="M0 18.5L10 8.5L20 18.5" stroke="' + c + '" stroke-width="4.6" fill="none"/>'; break;
      case 'cross': inner = '<rect x="7.6" y="0" width="4.8" height="24" fill="' + c + '"/><rect x="0" y="6.6" width="20" height="4.8" fill="' + c + '"/>'; break;
      case 'saltire': inner = '<path d="M0 0L20 22M20 0L0 22" stroke="' + c + '" stroke-width="4.4"/>'; break;
    }
    return '<svg class="shield" viewBox="0 0 20 24" aria-hidden="true" focusable="false"><clipPath id="' + id + '"><path d="' + o + '"/></clipPath><g clip-path="url(#' + id + ')"><rect width="20" height="24" fill="' + f + '"/>' + inner + '</g><path d="' + o + '" fill="none" stroke="#f1e6c8" stroke-opacity=".55" stroke-width="1"/></svg>';
  };
  /* a plain stone banner for the game's CPU lords, so they are never mistaken for entrants */
  var lord = '<svg class="shield" viewBox="0 0 20 24" aria-hidden="true" focusable="false"><path d="M1 1h18v11c0 6-4 9.6-9 11-5-1.4-9-5-9-11z" fill="#8f8a80"/><path d="M4 9h3V6h2v3h2V6h2v3h3v8H4z" fill="#4d4a44"/></svg>';
  window.SBART = { sprites: sprites, shield: shield, fableShield: fableShield, lord: lord };
})();
