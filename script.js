const state={energy:82,fitness:71,focus:64,morale:88,xp:1840,rank:7,phase:'Practice 1',race:3};
const races=[
 {name:'AUSTRIAN GP',circuit:'RED BULL RING',date:'JUN 30 — JUL 02',round:'09',temp:'24°',weather:'SUNNY'},
 {name:'BRITISH GP',circuit:'SILVERSTONE',date:'JUL 07 — 09',round:'11',temp:'21°',weather:'CLOUDY'},
 {name:'BELGIAN GP',circuit:'SPA-FRANCORCHAMPS',date:'JUL 28 — 30',round:'13',temp:'17°',weather:'VARIABLE'},
 {name:'JAPANESE GP',circuit:'SUZUKA',date:'APR 21 — 23',round:'04',temp:'18°',weather:'DRY'},
 {name:'SINGAPORE GP',circuit:'MARINA BAY',date:'SEP 15 — 17',round:'16',temp:'29°',weather:'HUMID'}
];
const $=s=>document.querySelector(s);
function clamp(n,min=0,max=100){return Math.max(min,Math.min(max,n))}
function render(){
 $('#energyValue').textContent=state.energy; $('#fitnessValue').textContent=state.fitness+'%'; $('#focusValue').textContent=state.focus+'%'; $('#moraleValue').textContent=state.morale+'%';
 $('#fitnessBar').style.width=state.fitness+'%'; $('#focusBar').style.width=state.focus+'%'; $('#moraleBar').style.width=state.morale+'%';
 $('#xpValue').textContent=state.xp.toLocaleString(); $('#xpBar').style.width=clamp((state.xp%2500)/25)+'%'; $('#rankValue').textContent=state.rank; $('#rankProgress').style.width=clamp(100-state.rank*7)+'%';
}
function toast(text){const t=$('#toast');t.textContent=text;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),1800)}
function addFeed(type,title,text){const feed=$('#feed');const p=document.createElement('p');p.innerHTML=`<i class="${type}"></i><span><b>${title}</b>${text}</span><small>now</small>`;feed.prepend(p)}
function setRace(dir=0){state.race=clamp(state.race+dir,0,races.length-1);const r=races[state.race];$('#raceName').textContent=r.name;$('#circuitName').textContent=r.circuit;$('#raceDate').textContent=r.date;$('#roundNum').textContent=r.round;$('#weatherTemp').textContent=r.temp;$('#weatherText').textContent=r.weather}
$('#prevRace').onclick=()=>setRace(-1);$('#nextRace').onclick=()=>setRace(1);
document.querySelectorAll('.schedule-item').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.schedule-item').forEach(b=>b.classList.remove('active'));btn.classList.add('active');state.phase=btn.dataset.phase;$('#startBtn span').textContent=state.phase==='Race'?'START RACE':'START SESSION'});
$('#startBtn').onclick=()=>{$('#modalPhase').textContent=state.phase;$('#sessionModal').classList.add('open');$('#sessionModal').setAttribute('aria-hidden','false')};
$('#closeModal').onclick=()=>{$('#sessionModal').classList.remove('open');$('#sessionModal').setAttribute('aria-hidden','true')};
$('#sessionModal').onclick=e=>{if(e.target.id==='sessionModal')$('#closeModal').click()};
document.querySelectorAll('.choices button').forEach(btn=>btn.onclick=()=>{
 const choice=btn.dataset.choice;if(state.energy<8){toast('Not enough energy');return}
 if(choice==='push'){state.fitness-=8;state.focus-=3;state.morale+=2;state.xp+=180}
 if(choice==='balanced'){state.fitness-=4;state.focus+=5;state.morale+=3;state.xp+=120}
 if(choice==='learn'){state.fitness-=2;state.focus+=8;state.morale+=1;state.xp+=140}
 state.energy-=12;const active=document.querySelector('.objective input:not(:checked)');if(active)active.checked=true;
 if(choice==='push')addFeed('orange','Engineers','Strong pace reported on the first run.');
 if(choice==='balanced')addFeed('green','Coach','Session complete. Confidence is building.');
 if(choice==='learn')addFeed('blue','Strategy','Setup data has improved the race model.');
 $('#closeModal').click();render();toast(`${state.phase} complete  •  +120 XP`);
});
document.querySelectorAll('.objective input').forEach(cb=>cb.onchange=()=>{if(cb.checked){state.xp+=80;render();toast('Objective complete  •  +80 XP')}});
$('#resetBtn').onclick=()=>{document.querySelectorAll('.objective input').forEach(cb=>cb.checked=false);toast('Objectives reset')};
$('#soundBtn').onclick=()=>{const on=$('#soundBtn').textContent==='♪';$('#soundBtn').textContent=on?'×':'♪';toast(on?'Sound muted':'Sound on')};
$('#avatarBtn').onclick=()=>toast('Profile: Jules Arden');
render();
