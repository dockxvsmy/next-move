const $=id=>document.getElementById(id),all=[...bank,...follow],key='nextMove.v1'
let log=[],today=day(),view,deck=[],filters={},mode,m,i,chain,stage,tries,stamp,locked
function unavailable(){$('save').textContent='Storage unavailable. Progress lasts for this visit only.'}
try{log=JSON.parse(localStorage.getItem(key)||'[]')}catch{unavailable()}
const xp=()=>log.reduce((s,h)=>s+h.xp,0),done=id=>log.some(h=>h.id===id)
function updateStats(){$('stats').innerHTML=`${xp()} XP · ${streak(log,day())}d ↗`;$('stats').setAttribute('aria-label','Progress and badges, '+xp()+' XP')}
function show(html,v){view=v;updateStats();$('app').innerHTML=html;$('app').focus();window.scrollTo(0,0)}
const back='<button class="back" onclick="home()">← Mission hub</button>'
const tones={P:'#6acaff',B:'#b5f559',C:'#c29cff',M:'#ffbb79'},symbols={P:'⚛',C:'H₂',B:'✧',M:'∫'}
function landscape(){
 let paths=''
 for(let j=0;j<24;j++){
 let d=''
 for(let x=0;x<=700;x+=5){
 const y=214+j*5+Math.sin(x/54+j/8)*21-(110*Math.exp(-(((x-500+j*3)/84)**2))+52*Math.exp(-(((x-220-j*3)/62)**2)))*(1-j/30)
 d+=(x?'L':'M')+x+' '+y.toFixed(1)}
 paths+=`<path d="${d}V340H0Z" fill="#092762" stroke="#43aeff" stroke-width="1.3"/>`}
 return `<svg aria-hidden="true" viewBox="0 0 700 330"><defs><pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="1" fill="#97dfff"/></pattern></defs><path fill="url(#dots)" d="M0 0H700V330H0Z"/><circle cx="483" cy="145" r="91" fill="#baff42"/><circle cx="483" cy="145" r="105" fill="none" stroke="#ceff99" opacity=".5"/>${paths}<path d="M329 330Q560 248 382 233T476 131" fill="none" stroke="#c2ff47" stroke-width="4" stroke-dasharray="9 6"/><circle cx="476" cy="131" r="9" stroke="white" stroke-width="4" fill="#063dab"/></svg>`
}
function cleared(id){return log.some(h=>h.id===id&&h.daily===today)}
function home(){
 today=day()
 let ids=daily(today),next=ids.find(id=>!cleared(id))
 show(`<section class="hero">${landscape()}<small>VOITYM &nbsp; / &nbsp; STEM ARCADE &nbsp; • &nbsp; V1.0</small><h1>NEXT <em>MOVE</em></h1><p>Use STEM to decide what happens next.</p><button class="primary" onclick="launch(${next??ids[0]})">${next==null?'Replay daily':'Start daily mission'} &nbsp; ▶</button></section>
 <div class="row"><h2>Daily missions <small>${ids.filter(cleared).length}/4</small></h2><small id="clock"></small></div>
 <div class="grid">${ids.map(id=>{let a=bank[id];return `<button class="tile" onclick="launch(${id})" style="--tone:${tones[a.code[0]]}"><i aria-hidden="true">${symbols[a.code[0]]}</i><small style="color:var(--tone)">${a.subject} · F${a.code[1]}</small><strong>${a.title}</strong><span>${cleared(id)?'<b>✓ Cleared</b>':a.difficulty+' &nbsp; →'}</span></button>`}).join('')}</div>
 <div class="pair"><button class="tile" onclick="practice()"><small>01 / Free play</small><strong>Unlimited Practice ↗</strong><span>${bank.length} missions · Choose your topic</span></button><button class="tile" onclick="mixed()"><small>02 / Two stages</small><strong>Mixed Challenge ↗</strong><span>Carry your result into a second subject</span></button></div><p></p><button class="wide" onclick="profile()">My progress & badges →</button>`,'home');tick()
}
function tick(){
 if(today!==day()){today=day();updateStats();if(view==='home')return home()}
 if($('clock'))$('clock').textContent='Resets in '+new Date(86400000-1-(Date.now()+28800000)%86400000).toISOString().slice(11,19)+' MYT'
}
setInterval(tick,1000);document.addEventListener('visibilitychange',tick)
const fields=['subject','form','chapter','difficulty']
const pool=(keys=fields)=>bank.filter(a=>keys.every(k=>!filters[k]||filters[k]===a[k]))
function practice(changed){
 if(changed){filters[changed]=$(changed).value;deck=[];if(['subject','form'].includes(changed))filters.chapter=''}
 const list=pool()
 show(back+`<h2>Unlimited Practice</h2><section><div class="pair">${fields.map(k=>{
 let opts=[...new Set((k==='chapter'?pool(fields.slice(0,2)):bank).map(a=>a[k]))]
 return `<label>${k[0].toUpperCase()+k.slice(1)}<select id="${k}" onchange="practice('${k}')"><option value="">All</option>${opts.map(v=>`<option ${filters[k]===v?'selected':''}>${v}</option>`).join('')}</select></label>`}).join('')}</div><p>${list.length} available · ${list.length?'Shuffle without repeats until the deck clears.':'Try another difficulty or reset filters.'}</p><div class="row"><button onclick="filters={};deck=[];practice()">Reset filters</button><button class="primary" ${list.length?'':'disabled'} onclick="draw()">Draw mission →</button></div></section>`,'practice')
 if(changed)$(changed).focus()
}
function draw(){
 if(!deck.length){deck=shuffled(pool());if(deck.length>1&&deck[deck.length-1]===m)deck.unshift(deck.pop())}
 mode='Practice';start(deck.pop(),Math.floor(Math.random()*3))
}
function mixed(){
 show(back+`<h2>Mixed Challenge</h2><p>Two decisions, one operation. Use the first result in stage two.</p><div class="pair">${chains.map(([name,title],j)=>`<button class="tile" onclick="begin(${j})"><small>${bank.find(a=>a.title===title).subject} → ${follow[j].subject}</small><strong>${name} ↗</strong><span>${title} + ${follow[j].title}</span></button>`).join('')}</div>`,'mixed')
}
function begin(j){chain=j;stage=1;mode='Mixed';start(bank.find(a=>a.title===chains[j][1]),Math.floor(Math.random()*3))}
function launch(id){tick();if(!daily(today).includes(id))return home();mode='Daily';stamp=today;start(bank[id],(today+id)%3)}
function fill(s,k=i){return s.replaceAll('@',m.xs[k])}
function start(a,k){
 m=a;i=k;tries=0;locked=false
 const alt=units[m.unit]
 show(back+`<article><small>${mode==='Mixed'?chains[chain][0]+' · '+stage+'/2':mode} / ${m.difficulty}</small><h2>${m.title}</h2><span class="tag">${m.subject} · ${m.form} · Ch ${m.chapter}</span><p>${fill(m.story)}</p>
 <div class="box"><small>01 / Field estimate</small><form id="calc"><label for="answer">${m.label} (${m.unit})</label><div style="display:flex;gap:8px"><input id="answer" required autocomplete="off" inputmode="decimal" placeholder="Your value" aria-describedby="round"><select aria-label="Answer unit" id="unit" style="width:40%"><option value="1">${m.unit}</option>${alt?`<option value="${alt[1]}">${alt[0]}</option>`:''}</select></div><div class="muted" id="round">Use at least 3 decimal places if rounding.</div><p></p><button class="primary wide">Check estimate →</button></form>
 <details><summary>Get a hint</summary>Use x for the changing value (${m.xs[i]}). Try ${m.working.replaceAll('@','x')}.</details><div role="status" id="feedback"></div></div>
 <div id="decision"></div><div id="result" aria-live="polite"></div></article>`,'mission')
 $('calc').onsubmit=e=>{e.preventDefault();if(locked)return
 if(!valid(m,i,$('answer').value,+$('unit').value)){tries++;$('feedback').innerHTML=`<span class="warn">Estimate outside tolerance. Check your units and working.</span> ${tries>=2?'<button type="button" onclick="reveal()">Show solution</button>':''}`;return}
 decide()}
}
function reveal(){$('feedback').textContent=fill(m.working)+' ≈ '+m.answers[i]+' '+m.unit+'. Enter this result in the matching unit to continue.'}
function decide(){
 locked=true;$('calc').hidden=true;$('feedback').innerHTML=`<b>✓ ${fill(m.working)} ≈ ${m.answers[i]} ${m.unit}</b>`
 $('decision').innerHTML=`<small>02 / Make the call</small><h3>${m.choice}?</h3><div class="pair"><button onclick="finish(true)">Proceed</button><button onclick="finish(false)">Change plan</button></div><div id="warning" class="warn" role="alert"></div>`
 $('decision').querySelector('button').focus()
}
function finish(yes){
 if(!locked)return
 const ok=meets(m,i),limit=+m.rule.slice(3),min=m.rule.startsWith('min'),right=yes===ok
 const reason=`${m.answers[i]} ${m.unit} ${ok?'meets':'misses'} the ${min?'minimum':'maximum'} of ${limit} ${m.unit}.`
 if(!right){tries++;$('warning').textContent=`${yes?'Plan halted. The selected option fails its requirement.':'You delayed a workable option.'} ${reason} Try again.`;return}
 locked=false
 let points=(levels.indexOf(m.difficulty)+1)*20+(tries?0:10)
 if(mode==='Daily'&&log.some(h=>h.daily===stamp&&h.id===m.id))points=0
 log.unshift({id:m.id,day:day(),daily:mode==='Daily'?stamp:null,mode,xp:points,tries,i})
 try{localStorage.setItem(key,JSON.stringify(log))}catch{unavailable()}
 updateStats();$('decision').innerHTML=''
 $('result').innerHTML=`<h3 class="good">Mission clear · +${points} XP</h3><p>${m.choice}? <b>${ok?'Proceed':'Change plan'}.</b> ${reason}</p><p>${explain[m.id]}</p>
 <div class="box"><small>What if? · Live model</small><label for="slider">Change the scenario input</label><input type="range" id="slider" min="0" max="2" value="${i}"><div id="sim" aria-live="polite"></div></div>
 ${mode==='Mixed'&&stage===1?'<button class="primary" onclick="stage=2;start(follow[chain],i)">Carry result to stage 2 →</button>':mode==='Practice'?'<button class="primary" onclick="draw()">Next draw →</button> <button onclick="practice()">Filters</button>':mode==='Mixed'?'<button onclick="mixed()">More operations →</button>':back}`
 $('slider').oninput=simulate;simulate();$('slider').focus();$('result').scrollIntoView({block:'start'})
}
function simulate(){
 let j=+$('slider').value,n=m.answers[j],limit=+m.rule.slice(3),max=Math.max(limit,...m.answers)*1.1
 $('slider').setAttribute('aria-valuetext',m.xs[j])
 $('sim').innerHTML=`<p>${fill(m.story,j)}</p><svg viewBox="0 0 320 32" aria-hidden="true"><rect y="7" width="320" height="18" fill="#223657"/><rect y="7" width="${320*n/max}" height="18" fill="${meets(m,j)?'#c2ff47':'#ffb351'}"/><path stroke="white" stroke-width="3" d="M${320*limit/max} 0v32"/></svg>${fill(m.working,j)} ≈ ${n} ${m.unit}<br>${meets(m,j)?'Proceed':'Change plan'} · White line = ${m.rule.slice(0,3)} ${limit} ${m.unit}`
}
function profile(){
 const dates=new Set(log.map(h=>h.day))
 show(back+`<h2>Field record</h2><section><h3>${xp()} XP · ${streak(log,day())} day streak</h3><p>${log.length} clears · ${log.filter(h=>!h.tries).length} first try</p>
 ${Object.values(subjects).map(s=>{let a=bank.filter(m=>m.subject===s),n=a.filter(m=>done(m.id)).length;return `<label>${s} · ${n}/${a.length}<progress max="${a.length}" value="${n}"></progress></label>`}).join('')}
 <p class="muted">Mastery counts distinct core missions cleared. Earn 20, 40 or 60 XP by difficulty, plus 10 for a clean run. Daily replays earn no extra XP.</p>
 <h3>Badges</h3>${[['First move',log.length],['Ten clears',log.length>=10],['Cross-training',follow.some(a=>done(a.id))],['All four subjects',Object.values(subjects).every(s=>bank.some(a=>a.subject===s&&done(a.id)))],['3 days in a row',[...dates].some(d=>dates.has(d-1)&&dates.has(d-2))]].map(([n,y])=>y?`<b>◆ ${n} &nbsp;</b>`:`<span class="muted">◇ ${n} &nbsp;</span>`).join('')}</section><h2>History</h2>${log.map(h=>`<div class="line row">${all[h.id].title}<small>${new Date(h.day*86400000).toISOString().slice(0,10)} · ${h.mode} +${h.xp} XP</small></div>`).join('')||'Complete your first mission to start a record.'}`,'profile')
}
home()
