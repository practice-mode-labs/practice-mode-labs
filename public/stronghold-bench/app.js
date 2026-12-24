const $ = s=>document.querySelector(s)
const icon = id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>'
const dialog=$('dialog'), content=$('#content'), detail=$('#detail')
const cohorts=SB.R.arena.slice().sort((a,b)=>Number(b.cohort===SB.HEADLINE)-Number(a.cohort===SB.HEADLINE))
const labels=cohorts.map(c=>c.cohort===SB.HEADLINE?'Arena pilot':c.cohort.startsWith('ladder')?'Arena ladder':'Elo · '+c.cohort.slice(-6))
const models=SB.models.map(SB.nm)
const state={map:0,sort:'rate',direction:-1}
const players=()=>Object.keys(cohorts[state.map].players).map(m=>SB.models.indexOf(m))
const onMap=i=>SB.games.filter(g=>g.cohort===cohorts[i].cohort)
const includesModel=(g,id)=>g.p1===SB.models[id]||g.p2===SB.models[id]
const model=id=>'<span class="model">'+shield(id)+models[id]+'</span>'
const rate=row=>row.rate==null?'—':row.rate.toFixed(1)+'%'
function summary(list,id) {
  const starts=list.filter(g=>includesModel(g,id))
  const all=starts.filter(g=>g.status==='finished')
  const count=v=>all.filter(g=>SB.resultFor(g,SB.models[id])===v).length
  const wins=count('W')
  return {id,starts,all,wins,draws:count('D'),losses:count('L'),rate:all.length?wins/all.length*100:null}
}
function ranking(){
  const list=onMap(state.map), rows=players().map(id=>summary(list,id))
  for(const row of rows)row.rank=row.rate==null?null:1+rows.filter(r=>r.rate>row.rate).length
  return rows.sort((a,b)=> (a.rank??Infinity)-(b.rank??Infinity)||models[a.id].localeCompare(models[b.id]))
}
let pair=ranking().slice(0,2).map(r=>r.id)
function select(name,label,ids,values,value){
  const options=ids.map(i=>`<option value="${i}" ${value===i?'selected':''}>${values[i]}</option>`).join('')
  return `<label class="control filter">${name==='map'?icon('map'):''}<select name="${name}" aria-label="${label}">${options}</select>${icon('down')}</label>`
}
function form(row,interactive=false){
  return '<span class="form">'+row.starts.slice(0,5).reverse().map(g=>{
    const v=SB.resultFor(g,SB.models[row.id]), title=g.run+' · '+SB.resultWord[v]
    const chip=`<span class="${v}" title="${title}">${v}</span>`
    return interactive?`<button data-game="${g.run}" aria-label="${title}">${chip}</button>`:chip
  }).join('')+'</span>'
}
const record = ({wins,draws,losses})=>`<span class="record" role="img" aria-label="${wins} wins, ${draws} draws, ${losses} losses">${wins}<i>–</i>${draws}<i>–</i>${losses}</span>`
function leaderboard(){
  const rows=ranking()
  const {sort,direction}=state
  const compare=(a,b)=>sort==='name'?models[a.id].localeCompare(models[b.id]):a[sort]-b[sort]
  rows.sort((a,b)=>(sort==='rate' && (a.rate==null||b.rate==null) ? Number(a.rate==null)-Number(b.rate==null) : compare(a,b)*direction)||a.rank-b.rank)
  const head = (key,title)=>`<th class="${key}" scope="col" ${sort===key?'aria-sort="'+(direction===1?'ascending':'descending')+'"':''}>
    <button class="column" data-sort="${key}">${title}${sort===key?icon('sort'):''}</button></th>`
  content.innerHTML=`<div class="board"><table aria-label="Arena standings by observed win rate, finished matches only">
    <thead><tr><th class="rank" scope="col">Rank</th>${head('name','Model')}${head('rate','Win rate')}
      <th class="wdl" scope="col" title="Wins, draws, losses over finished games">W – D – L</th><th class="count" scope="col" title="Finished matches">Matches</th>
      <th class="last" scope="col">Last 5</th><th class="more"><span class="sr">Details</span></th></tr></thead>
    <tbody>${rows.map(r=>`<tr data-model="${r.id}">
      <td class="rank">${r.rank?(r.wins?medal(r.rank):'<span class="number">'+r.rank+'</span>'):'—'}</td>
      <th scope="row" class="name"><button class="row-link" data-model="${r.id}">${model(r.id)}</button></th>
      <td class="rate"><span class="meter"><strong>${rate(r)} <small class="den">${r.wins}/${r.all.length}</small></strong><span><b style="width:${r.rate??0}%"></b></span></span></td>
      <td class="wdl">${record(r)}</td><td class="count">${r.all.length}</td>
      <td class="last">${form(r)}</td><td class="more">${icon('right')}</td></tr>`).join('')}
    </tbody></table></div>
    <div class="notes"><span>Rank and medals show observed wins / finished matches, not a proven order. Medals need at least one win. Ties share rank. Matches = finishes, including unrated games. Last 5 = starts by run number, oldest first. W = win, D = draw, L = loss, T = wall-clock timeout, never a draw and never rated. — = no finishes.</span><span class="touch-note">Rank and medals show observed wins / finished matches, not a proven order. Medals need at least one win. Ties share rank. — = no finishes. Select a model for its record.</span><a href="method.html#scoring">How rankings work</a></div>`
  $('#status').textContent='Sorted by '+(sort==='rate'?'win rate':'model')+(direction===1?' ascending':' descending')
}
function openDialog(title,body){
  $('#dialog-title').innerHTML=title
  detail.innerHTML=body
  if(!dialog.open)dialog.showModal()
  else dialog.querySelector("button").focus()
  dialog.scrollTop=0
}
function limits(){
  const c=cohorts[state.map]
  openDialog('Not yet separated',`<p>${c.cohort} · ${c.scenarios.join(', ')} · ${c.games.started} started, ${c.games.finished} finished, ${c.games.timeout} wall-clock timeouts.</p>
    <p>Rank shows observed wins divided by finishes. Only ${c.pairs.rated} of ${c.pairs.total} pairs count toward the separate Arena ratings. Every sign test over pairs gives p = 1. ${SB.onePair(c)}</p>
    <p>The hero counts all Arena and Campaign starts. Campaign games against CPU lords have their own table.</p>
    <a class="control primary" href="standings.html#arena">Paired ratings and intervals</a><a class="control primary" href="standings.html#campaign">Campaign results</a>`)
}
function showModel(id){
  const r=summary(onMap(state.map),id), c=cohorts[state.map], key=SB.models[id]
  const rows=cohorts.map((group,i)=>{
    const a=summary(onMap(i),id)
    return a.starts.length?`<div class="line"><span>${labels[i]}</span>${record(a)}<strong>${rate(a)}</strong></div>`:''
  }).join('')
  openDialog(model(id),`<p>${c.cohort} · ${c.scenarios.join(', ')} · ${r.starts.length} started, ${r.all.length} finished, ${c.players[key].rated_games} rated</p>
    <div class="line"><strong>${rate(r)} win rate</strong><span>${r.wins}W &nbsp; ${r.draws}D &nbsp; ${r.losses}L</span></div>
    <div class="line">Last 5 starts${form(r,true)}</div>
    <h3>Cohort records</h3>
    <div class="line labels"><span>Cohort</span><span>W – D – L</span><span>Win rate</span></div>${rows}
    <p>${SB.onePair(c)} Select a result above for match details.</p>
    <a class="control primary" href="matches.html?track=arena&amp;model=${SB.slug(key)}">View matches ${icon('right')}</a>`)
}
function showMatch(game){
  const a=SB.models.indexOf(game.p1),b=SB.models.indexOf(game.p2)
  const seat=id=>`<div class="line">${model(id)}<strong>${({W:'Win',D:'Draw',L:'Loss',T:'Timeout'})[SB.resultFor(game,SB.models[id])]}</strong></div>`
  openDialog('Match '+game.run,`<p>${game.scenario} · ${game.slices} slices</p>${seat(a)}${seat(b)}
    <p>${SB.outcomeText(game)}</p><h3>Match totals</h3>
    <div class="line">${shield(a)}Starting side · 1 / 2${shield(b)}</div>
    <div class="line">Requests<strong>${game.requests}</strong></div>
    <div class="line">Cost<strong>${SB.usd(game.cost)}</strong></div>
    <p>${cohorts[state.map].efficiency.cost_basis.join(', ')}. Cost counts every started game, finished or not.</p>
    <a class="control primary" href="${SB.matchUrl(game.run)}">${game.replay?'Replay and evidence':'Match evidence'} ${icon('right')}</a>
    <button class="control primary" data-pair="${a},${b}">Compare models</button>`)
}
function compareResults(){
  const list=onMap(state.map)
  const direct=list.filter(g=>pair.every(id=>includesModel(g,id)))
  const drawn=direct.filter(g=>g.status==='finished'&&g.winner===null).length
  const finished=direct.filter(g=>g.status==='finished').length
  const both=pair.map(id=>summary(list,id))
  const line=(label,fn)=>`<div class="line"><strong>${fn(both[0])}</strong>${label}<strong>${fn(both[1])}</strong></div>`
  $('#comparisons').innerHTML=`<h3>Head-to-head</h3>
    ${line('Wins',r=>summary(direct,r.id).wins)}
    <p>${direct.length} started, ${finished} finished, ${drawn} drawn, ${direct.length-finished} timed out. ${SB.onePair(cohorts[state.map])}</p>
    <h3>Against all opponents</h3>
    ${line('Win rate',rate)}${line('Wins',r=>r.wins)}${line('Draws',r=>r.draws)}${line('Losses',r=>r.losses)}${line('Last 5',r=>form(r))}`
}
function compareDialog(){
  openDialog('Compare models',`<p>${cohorts[state.map].cohort}</p>
    <div class="duel">${pair.map((id,i)=>`<div>${shield(id)}${select('pair'+i,i?'Second model':'First model',players(),models,id)}</div>`).join('')}</div>
    <div id="comparisons" aria-live="polite"></div>`)
  compareResults()
}
document.addEventListener('change',e=>{
  const {name,value}=e.target
  if(name==='map'){
    state.map=Number(value)
    pair=ranking().slice(0,2).map(r=>r.id)
    leaderboard()
  }else if(name?.startsWith('pair')){
    const i=Number(name.slice(-1))
    if(pair[1-i]===Number(value))pair[1-i]=pair[i]
    pair[i]=Number(value)
    pair.forEach((id,j)=>{
      const item=$('[name="pair'+j+'"]')
      item.value=id
      item.closest('div').firstElementChild.outerHTML=shield(id)
    })
    compareResults()
  }
})
const bar=$('.bar')
const updateBar=()=>bar.classList.toggle('scrolled',window.scrollY>8)
window.addEventListener('scroll',updateBar,{passive:true})
updateBar()
function toggleMenu(show){
  $('.menu').setAttribute('aria-expanded',show)
  $('nav').classList.toggle('open',show)
  $('.menu').innerHTML=icon(show?'close':'menu')
}
document.addEventListener('focusin',e=>{
  if($('nav').classList.contains('open')&&!e.target.closest('nav,.menu'))toggleMenu(false)
})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&$('nav').classList.contains('open')){toggleMenu(false);$('.menu').focus()}
})
document.addEventListener('click',e=>{
  if(e.target.closest('.menu'))return toggleMenu(!$('nav').classList.contains('open'))
  if($('nav').classList.contains('open'))toggleMenu(false)
  if(e.target===dialog){
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()
    return
  }
  const el=e.target.closest('button,a,tr[data-model]')
  if(!el)return
  const d=el.dataset
  if(d.action==='limits')limits()
  if(d.action==='close')dialog.close()
  if(d.action==='compare')compareDialog()
  if(d.pair){pair=d.pair.split(',').map(Number);compareDialog()}
  if(d.sort){
    state.direction=state.sort===d.sort?-state.direction:d.sort==='rate'?-1:1
    state.sort=d.sort
    leaderboard()
    $('[data-sort="'+d.sort+'"]').focus({preventScroll:true})
  }
  if(d.model)showModel(+d.model)
  if(d.game)showMatch(SB.gameById[d.game])
})
const practiced=SB.D.practice.models
$('#stats').innerHTML=[['helmet',new Set([...SB.models,...practiced.map(m=>'llm:'+m.model)]).size,'models'],['swords',SB.games.length,'starts'],['scroll',practiced.reduce((n,m)=>n+m.games,0),'practice games']]
    .map(([key,count,label])=>`<span>${sprites[key]}${count} ${label}</span>`).join('')

$('#results h2').innerHTML=sprites.trophy+'Leaderboard'
$('.tools').innerHTML=select('map','Arena cohort',cohorts.map((_,i)=>i),labels,state.map)+
  `<button class="control" data-action="compare">${icon('compare')}Compare</button>`+
  `<a class="control" href="data/results.json" download id="export">${icon('download')}Download data</a>`
leaderboard()
