const fs=require('node:fs'),assert=require('node:assert/strict')
const {bank,follow,chains,valid,meets,units,chapters,explain,day,daily,shuffled,streak}=Function(fs.readFileSync('bank.js','utf8')+'\n'+fs.readFileSync('engine.js','utf8')+'\nreturn {bank,follow,chains,valid,meets,units,chapters,explain,day,daily,shuffled,streak}')()
const cases=[...bank,...follow]
assert.equal(new Set(cases.map(a=>a.title)).size,cases.length)
assert.equal(cases.length,explain.length)
for(const a of cases){
 assert(chapters[a.code]&&explain[a.id].length>40,a.title)
 assert.equal(new Set(a.answers.map((_,i)=>meets(a,i))).size,2,a.title)
 a.xs.forEach((x,i)=>{
 let s=a.working.replaceAll('@',x).replaceAll('−','-').replaceAll('÷','/').replaceAll('×','*').replaceAll('²','**2').replaceAll('³','**3').replaceAll('^','**').replace('√','Math.sqrt').replace('log₂','Math.log2').replace('log₁₀','Math.log10').replace('-3**2','-(3**2)').replace(/(cos|sin) ([0-9.]+)°/g,'Math.$1($2*Math.PI/180)')
 let expected=Function('return '+s)()
 assert(Math.abs(expected-a.answers[i])<0.000006,a.title+' '+s+' '+expected)
 for(const f of [1,units[a.unit]?.[1]||1]){
 assert(valid(a,i,(expected*f).toFixed(3),f),a.title)
 for(const bad of ['',0,'3abc','NaN',-1,expected*f+1])assert(!valid(a,i,bad,f),a.title)
 }
 })
}
chains.forEach((c,i)=>assert.deepEqual(bank.find(a=>a.title===c[1]).answers,follow[i].xs))
let mid=Date.parse('2026-12-21T16:00:00Z')
assert.equal(day(mid)-day(mid-1),1)
for(let d=20000;d<20365;d++){
 assert.equal(new Set([...daily(d),...daily(d+1)]).size,8)
 assert.equal(new Set(daily(d).map(j=>bank[j].subject)).size,4)
}
assert.equal(new Set(Array.from({length:26},(_,i)=>daily(i)).flat()).size,104)
assert.equal(streak([{day:2},{day:2},{day:1}],3),2)
assert.equal(streak([{day:2}],4),0)
assert.equal(new Set(shuffled(bank)).size,104)
console.log('Passed',cases.length*3,'formula checks, numeric validation, links, rotation, streaks and shuffle')
