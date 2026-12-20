const subjects={P:'Physics',C:'Chemistry',B:'Biology',M:'Additional Mathematics'}
const levels=['Easy','Medium','Hard']
function parse(row,id){
 const [code,title,story,label,unit,inputs,working,keys,choice,rule]=row.split('|')
 const xs=inputs.split(' ').map(Number), answers=keys.split(' ').map(Number)
 const difficulty=levels[/[√²³^]|log|cos|sin|÷.*÷/.test(working)?2:working.length>7?1:0]
 return {id,code,title,story,label,unit,xs,working,answers,choice,rule,difficulty,subject:subjects[code[0]],form:'Form '+code[1],chapter:code.slice(2)+' · '+chapters[code]}
}
const bank=rows.map(parse)
const units={m:['cm',100],km:['m',1000],cm:['mm',10],L:['mL',1000],mL:['L',.001],Pa:['kPa',.001],J:['kJ',.001],kJ:['J',1000],W:['kW',.001],g:['mg',1000],kg:['g',1000],mol:['mmol',1000],A:['mA',1000],Wh:['kWh',.001],'m/s':['km/h',3.6]}
const day=(time=Date.now())=>Math.floor((time+28800000)/86400000)
const daily=d=>[0,1,2,3].map(i=>26*i+(d*7+i*5)%26)
const shuffled=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function valid(m,i,raw,f=1){
 let s=String(raw).trim().replace(',','.')
 return /^(?:\d+\.?\d*|\.\d+)$/.test(s)&&Math.abs(Number(s)-m.answers[i]*f)<=.00051+0.000006*f
}
function meets(m,i){let n=+m.rule.slice(3);return m.rule.startsWith('min')?m.answers[i]>=n:m.answers[i]<=n}
const chains=[
 ['Sun after the storm','Island grid','C53|Heat reserve|Your array produced @ Wh. A backup fuel releases 720 kJ per mole. How many moles would match that energy at full efficiency? Use 1 Wh = 3600 J.|Fuel demand|mol|400 600 800|@ × 3600 ÷ 1000 ÷ 720|2 3 4|Use a 3 mol backup|max3'],
 ['Air under pressure','Respiration budget','C43|Gas inventory|The test needs @ mmol oxygen. At 24 L/mol, calculate its gas volume at room conditions.|Volume|mL|12 18 24|@ × 24|288 432 576|Use the 500 mL chamber of pure oxygen in the model|max500'],
 ['Monsoon alert','Flash flood','P52|Basin alert|The full @ m³ enters an empty vertical-sided tank of base area 10 m². Use freshwater density 1000 kg/m³ and g = 9.81 m/s². Find bottom gauge pressure.|Gauge pressure|Pa|18 40 70|1000 × 9.81 × (@ ÷ 10)|17658 39240 68670|Select a 45000 Pa sensor|max45000']
]
const follow=chains.map((c,i)=>parse(c[2],104+i))
function streak(log,today){
 const dates=new Set(log.map(h=>h.day));let d=dates.has(today)?today:today-1,n=0
 while(dates.has(d--))n++
 return n
}
