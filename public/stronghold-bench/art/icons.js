// Small original sprites, drawn on a one-unit grid.
const sprite = (rows, palette={}) => {
  const colors = {k:'#302633', w:'#fff9d8', y:'#ffd760', a:'#e99a32', b:'#98522e',
    r:'#cf3526', d:'#81232c', g:'#47835a', f:'#98bc64', s:'#8da3ba', t:'#526079', h:'#dce9ee', ...palette}
  const paths = {}
  rows.forEach((row,y)=>[...row].forEach((pixel,x)=>{
    if(colors[pixel]) paths[pixel]=(paths[pixel] || '')+'M'+x+' '+y+'h1v1h-1z'
  }))
  return '<svg aria-hidden="true" viewBox="0 0 '+Math.max(...rows.map(r=>r.length))+' '+rows.length+'" shape-rendering="crispEdges">'+
    Object.keys(paths).map(key=>'<path fill="'+colors[key]+'" d="'+paths[key]+'"/>').join('')+'</svg>'
}
const sprites = {
 trophy:sprite([
  '...kkkkkkkkkk...',
  '...kwyyyyyyak...',
  '.kkkwayyyyaakkk.',
  'kyykwwyyyyaakyyk',
  'kykkwyyyyyaakkyk',
  'kakkwyyyyaaakkak',
  '.kakyyyyyaaakak.',
  '..kkayyyyaabkk..',
  '....kayyyaak....',
  '.....kayaak.....',
  '......kyak......',
  '......kyak......',
  '.....kayyakk....',
  '....kkkkkkkk....',
  '...kbbbyybbbk...',
  '...kkkkkkkkkk...']),
 helmet:sprite([
  '......kkkkk.....',
  '....kkrrrrdkk...',
  '...krrrdddrddk..',
  '...krdk..kdddk..',
  '...kdk.kk.kddk..',
  '...kk.kayk.kk...',
  '....kkhhsskk....',
  '...khhwwhsstk...',
  '..khhhhhhssstk..',
  '..khhssssstttk..',
  '..kttkkkkkkkkk..',
  '..khtkkkkykkk...',
  '..khhtsssysstk..',
  '...kssttstttk...',
  '....kkttsttk....',
  '......kkkkk.....']),
 swords:sprite([
  'kk............kk',
  'khkk........kkhk',
  '.kwhk......khhk.',
  '.kshhk....khhsk.',
  '..kshhk..khhsk..',
  '...kshhkkhhsk...',
  '....kshhhwsk....',
  '.....kshhsk.....',
  '..kk.khhsskk.kk.',
  '..kykhhskhskkyk.',
  '...kyhsk.khyak..',
  '...kkyak.kyakk..',
  '..kbkkak.kakbbk.',
  '.kbk..kk.kk.kbbk',
  'kyk..........kyk',
  'kk............kk']),
 map:sprite([
  '.....k..........',
  '...kkykk...kkk..',
  '.kkyywwykkkywyk.',
  'kywwywyyaywwyyk.',
  'kyfgfywyaywrryk.',
  'kygggyfyaywwryk.',
  'kyfggyfyayrrwyk.',
  'kywygyfyaywwyyk.',
  'kywwywwyaywggyk.',
  'kywryyywayfggyk.',
  'kyrrrwwyaywfyyk.',
  'kywryykkyywykk..',
  'kyyykk..kkkyk...',
  '.kkk......kk....'],{k:'#56362a',y:'#f6d487',a:'#cd944d'})
}
function medal(rank){
 if(rank>3)return '<span class="number">'+rank+'</span>'
 const [k,w,y,a,b]=['','884011 fff5af ffce36 ed9116 c57018','455368 ffffff dce6ee a4b3c8 8493a4','813d2c ffd399 ed995d ce6e3e b35b36'][rank].split(' ').map(v=>'#'+v)
 return '<span class="sr">'+rank+'</span>'+sprite([
  '..dd...dd..',
  '..drd.drd..',
  '...drdrd...',
  '...kkkkk...',
  '..kwwyyak..',
  '.kwyyyyyak.',
  '.kwyaayyak.',
  '.kyyyyyyak.',
  '.kayyyaabk.',
  '..kaaaabk..',
  '...kkkkk...'],{k,w,y,a,b})
}
const emblems=[
 ['...X...', 'X..X..X','.X.X.X.','XXXYXXX','.X.X.X.','X..X..X','...X...'],
 ['..XXX..','.X...X.','X.XXX.X','X.X.X.X','X.XXX.X','.X...X.','..XXX..'],
 ['...X...','...X...','..XXX..','XXXYXXX','..XXX..','...X...','...X...'],
 ['.....XX','.XX.XX.','X..XX.X','X.XX..X','XXX...X','.X...X.','X.XXX..'],
 ['.....X.','XX..XXX','.XX..X.','XXXXXXX','.XXXXX.','..XXX..','.......'],
 ['X..X..X','XX.X.XX','X.XXX.X','.XXXXX.','..XXX..','...X...','...X...'],
 ['...X...','..XXX..','XX...XX','.X.X.X.','.X...X.','X.XXX.X','...X...'],
 ['.......','XX...XX','XXX.XXX','XXXXXXX','XX.X.XX','XX...XX','.......']
]
function shield(index){
 const [l,m,s,f]=['ff9a54 dc5028 932429 fff6bc', '69dcc0 158375 0c494f e2ffec', '9dc2ff 4261d9 28278b ffffee', 'adb3c2 444955 212431 fff9da', '81cefb 237bc7 124077 e6f8ff', 'ff9175 b63240 771e3c ffe197', 'cdb7ff 754bb8 421b85 fff2f8', 'ffe07f d78216 97391b fff8ba',
    'b8eba0 4ea64a 1f5a2c f4ffe8', 'ffc3df d44a8e 8a1f58 fff0f8', 'dcc2a0 8a6240 4a3320 fff3e0'][index].split(' ').map(v=>'#'+v)
 const grid=[
  '.....kkkkk.....',
  '..kkklllllkkk..',
  'kklllmmmmmlsskk',
  'klmmmmmmmmmmssk',
  'klmmmmmmmmmmssk',
  'klmmmmmmmmmmssk',
  'klmmmmmmmmmmssk',
  'klmmmmmmmmmmssk',
  'klmmmmmmmmmmssk',
  '.klmmmmmmmmssk.',
  '.klmmmmmmmmssk.',
  '..klmmmmmmssk..',
  '...klmmmmssk...',
  '....kkmsskk....',
  '......ksk......',
  '.......k.......'
 ].map(row=>[...row])
 emblems[index % emblems.length].forEach((row,j)=>[...row].forEach((p,i)=>{if(p!=='.')grid[j+4][i+4]=p}))
 return sprite(grid.map(row=>row.join('')),{l,m,s,X:f,Y:'#ffde62',k:'#192338'})
}
