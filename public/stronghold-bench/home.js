/* Home page story: the rewound match and the practice results.
   Match run-096. A "turn" here is the number of turns played before the script took over; "ends" are turns played when it was over (60 is the limit); "refused" are the turns on which the game refused an order for soldiers.
   Results are from GPT-OSS 120B's side. Order: swordsmen, swordsmen with ten at home, archers; then the same started two turns later. */
const plans=['Swordsmen attack','Swordsmen attack, ten stay home','Archers attack']
const lost={end:35.65,refused:[15,18,22,28,33],stops:[
  {turn:20,ends:[[33.36,'W'],[29.82,'W'],[60,'W']],late:[[35.74,'W'],[30.46,'W'],[60,'W']],
    head:'Turn 20: still winnable.',says:'GPT-OSS had 7 soldiers to Qwen’s 22, but 2,207 gold to Qwen’s 844. All three plans win.'},
  {turn:25,ends:[[32.57,'W'],[31.98,'W'],[58.66,'W']],late:[[33.38,'W'],null,[60,'W']],
    head:'Turn 25: still winnable.',says:'It had 8 soldiers to 22, and 2,256 gold to 844. All three plans win.'},
  {turn:30,ends:[[36.67,'W'],[37.8,'W'],[60,'D']],
    head:'Turn 30: still winnable.',says:'It had no soldiers left but 2,299 gold, and Qwen’s own lord was closing in. Two plans win and one draws.'},
  {turn:35,ends:[[35.63,'L'],[35.62,'L'],[35.63,'L']],
    head:'Turn 35: too late.',says:'Qwen’s army had reached the lord, who had a fifth of its health left. All three plans lose within a turn.'}
]}
const word={W:'Win',D:'Draw',L:'Loss'}
const ending=([end,result])=>word[result]+(end===60?' at the turn limit':' on turn '+Math.ceil(end))
const chip=(result,x)=>`<span class="chip ${result}"${x==null?'':` style="--x:${x}"`}>${result}</span>`
const lane=(name,track,out,kind='')=>`<div class="lane ${kind}"><b>${name}</b><span class="track" aria-hidden="true">${track}</span><span class="out">${out}</span></div>`

for(const [id,art] of [['rewind','hourglass'],['practice','scroll'],['involved','banner']])
  $('#h-'+id).insertAdjacentHTML('afterbegin',sprites[art])

const rewinder=$('#rewinder')
rewinder.innerHTML=`<fieldset class="turns"><legend class="sr">Go back to</legend>${lost.stops.map(s=>`<label>
    <input type="radio" name="turn" value="${s.turn}" ${s.turn===30?'checked':''}>Turn ${s.turn}
    <span class="form" role="img" aria-label="${s.ends.map(e=>word[e[1]]).join(', ')}">${s.ends.map(e=>chip(e[1])).join('')}</span></label>`).join('')}</fieldset>
  <div class="replayed"><p class="says" aria-live="polite">${lost.stops.map(s=>`<span><strong>${s.head}</strong> ${s.says}</span>`).join('')}</p>
    <div class="lanes">${lane('What happened',`<i class="was" style="--to:${lost.end}"></i>${lost.refused.map(x=>`<i class="no" style="--x:${x-.5}"></i>`).join('')}${chip('L',lost.end)}<i class="marker">${sprites.hourglass}</i>`,'Castle lost on turn 36','played')}
      <div class="plans"></div>
      ${lane('',[0,10,20,30,40,50,60].map(x=>`<span style="--x:${x}">${x||'Turn 0'}</span>`).join(''),'','axis')}</div>
    <p class="key"><i class="no"></i>Orders for soldiers that the game refused, on turns ${lost.refused.slice(0,-1).join(', ')} and ${lost.refused.at(-1)}</p></div>
  <details class="all"><summary>See all 17 endings</summary><table>
    <thead><tr><th scope="col">Back to</th><th scope="col">Plan</th><th scope="col">Starts</th><th scope="col">Result</th></tr></thead>
    <tbody>${lost.stops.flatMap(s=>[s.ends,s.late||[]].flatMap((list,late)=>list.flatMap((e,i)=>e?`<tr><td>Turn ${s.turn}</td><td>${plans[i]}</td><td>${late?'Two turns later':'At once'}</td><td>${ending(e)}</td></tr>`:[]))).join('')}</tbody></table></details>`
const lanes=$('.lanes'), says=$('.says')
function draw(turn){
  const stop=lost.stops.find(s=>s.turn===turn)
  lanes.className='lanes before'
  $('.plans').innerHTML=stop.ends.map((e,i)=>lane(plans[i],`<i class="run ${e[1]}" style="--to:${e[0]}"></i>${chip(e[1],e[0])}`,ending(e))).join('')
  lost.stops.forEach((s,i)=>says.children[i].classList.toggle('now',s===stop))
}
function rewind(turn){
  seen.disconnect()
  draw(turn)
  lanes.offsetWidth // lets the browser draw the start before the change
  lanes.style.setProperty('--at',turn)
  lanes.className='lanes go'
}
rewinder.addEventListener('change',e=>rewind(Number(e.target.value)))
lanes.style.setProperty('--at',lost.end)
draw(30)
const seen=new IntersectionObserver(([entry])=>entry.isIntersecting&&rewind(30),{threshold:.6})
seen.observe(lanes)

/* Side by side, the two endings run in step: starting or pausing one does the same to the other. */
const endings=[...document.querySelectorAll('.endings video')], sideBySide=matchMedia('(min-width: 741px)')
endings.forEach((video,i)=>{
  const other=endings[1-i]
  video.addEventListener('play',()=>{
    if(sideBySide.matches&&other.paused){ other.currentTime=video.currentTime; other.play().catch(()=>{}) }
  })
  video.addEventListener('pause',()=>{ if(sideBySide.matches&&!video.ended) other.pause() })
})

$('.watch').addEventListener('click',e=>{
  e.preventDefault()
  openDialog('Rewinding, explained','<video src="media/rewind-explainer.mp4" poster="media/rewind-explainer.jpg" controls autoplay playsinline></video>')
})
dialog.addEventListener('close',()=>detail.querySelector('video')?.remove())

/* Practice gain: score with its own notes minus score with its notes from another challenge, in points out of 100, with the 95% range. */
const gains=SB.D.practice.models.map(m=>({...m,gain:m.gain*100,low:m.range[0]*100,high:m.range[1]*100})), deepseek=gains[0]
const signed=n=>(n<0?'−':'+')+Math.abs(n).toFixed(1)
$('#gain-plot').innerHTML=`<h3>Practice gain, in points out of 100</h3>
  <div class="lanes gains"><div class="lane marks" aria-hidden="true"><b></b><span class="track"><span style="--x:0">No gain</span><span style="--x:20">Pass mark</span></span><span class="out"></span></div>
    ${gains.map(g=>lane(g.name,`<i class="range" style="--x:${g.low};--to:${g.high}"></i><i class="dot" style="--x:${g.gain}"></i>`,`<strong>${signed(g.gain)}</strong> ${signed(g.low)} to ${signed(g.high)}`)).join('')}
    <div class="lane axis" aria-hidden="true"><b></b><span class="track">${[0,20,40].map(x=>`<span style="--x:${x}">${x?'+':''}${x}</span>`).join('')}</span><span class="out"></span></div></div>
  <p class="reading"><strong>DeepSeek passed.</strong> It scored ${Math.round(deepseek.own_notes*100)} out of 100 with its own notes and ${Math.round(deepseek.other_notes*100)} with the other ones. Asked to fill its granary, it first planted wheat and delivered no food. In practice it noted that buying flour and baking bread works better. Back on the private version it did that, and got full marks.</p>
  <p class="reading"><strong>Haiku didn’t.</strong> Its gain is too small to rule out luck. We repaired the practice step between the two runs, so compare each model with the pass mark and not with the other.</p>`

document.querySelectorAll('[data-sprite]').forEach(el=>el.insertAdjacentHTML('afterbegin',sprites[el.dataset.sprite]))
