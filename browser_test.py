from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 import os
 b=getattr(p,os.getenv('BROWSER','chromium')).launch()
 page=b.new_page()
 page.set_default_timeout(6000)
 errors=[]
 page.on('pageerror',lambda e:errors.append(str(e)))
 ev=page.evaluate
 click=page.click
 page.goto('http://127.0.0.1:8051')
 def fit():
  assert ev('document.documentElement.scrollWidth<=innerWidth'),ev('document.body.innerText.slice(0,140)')
 def solve():
  page.fill('#answer',str(ev('m.answers[i]')))
  click('#calc button')
  click('#decision button:nth-child('+str(ev('meets(m,i)?1:2'))+')')
  assert page.locator('#slider').count()
 for width in [320,390,412,768,1366]:
  page.set_viewport_size({'width':width,'height':850})
  ev('home()')
  fit()
  if width==390:page.screenshot(path='mobile.png')
  click('.hero button')
  fit()
  click('summary')
  page.fill('#answer','0')
  click('#calc button')
  assert 'tolerance' in page.inner_text('#feedback')
  solve()
  fit()
  page.focus('#slider')
  page.keyboard.press('End')
  assert ev('document.querySelector("#slider").value')=='2'
  click('#stats')
  fit()
  assert '◆ First move' in page.inner_text('main')
  click('.brand')
  click('text=Unlimited Practice')
  fit()
  page.select_option('#subject','Physics')
  page.select_option('#form','Form 5')
  assert ev('pool().length')==13
  page.select_option('#chapter',index=1)
  page.select_option('#difficulty',ev('pool()[0].difficulty'))
  click('text=Draw mission')
  assert ev('m.subject==="Physics" && m.form==="Form 5" && pool().includes(m)')
  solve()
  click('text=Filters')
  click('text=Reset filters')
  assert ev('pool().length')==104
  click('.brand')
  click('text=Mixed Challenge')
  fit()
  for j in range(3):
   page.locator('.tile').nth(j).click()
   solve()
   click('text=Carry result')
   assert ev('m.xs[i]===all[log[0].id].answers[i]')
   solve()
   fit()
   click('text=More operations')
  before=ev('xp()')
  page.reload()
  assert ev('xp()')==before
  print(width,'OK',before)
 assert ev('log.filter(h=>h.daily!==null&&h.xp>0).length')==4
 assert ev('new Set(Array.from({length:104},()=>{draw();return m.id})).size')==104
 page.set_viewport_size({'width':320,'height':750})
 ev("""()=>{mode='Practice';for(const a of all)for(let j=0;j<3;j++){
 start(a,j);$('answer').value=a.answers[j];$('calc').requestSubmit()
 if(!locked)throw Error(a.title)
 finish(!meets(a,j));if(!$('warning').textContent)throw Error('wrong choice')
 finish(meets(a,j));if(!$('slider')||document.documentElement.scrollWidth>innerWidth)throw Error('layout '+a.title)
 }}""")
 assert not errors,errors
 print('321 UI runs passed')

 ev('home()')
 page.select_option('#language','ms')
 assert 'Misi harian' in page.inner_text('main')
 before=ev('xp()')
 page.reload()
 assert ev("document.documentElement.lang==='ms' && xp()=== "+str(before))
 fit()
 click('text=Latihan Tanpa Had')
 page.select_option('#subject','Physics')
 page.select_option('#form','Form 4')
 assert ev("pool().length===13 && $('subject').selectedOptions[0].textContent==='Fizik'")
 page.select_option('#language','en')
 assert ev("pool().length===13 && $('subject').value==='Physics'")
 click('text=Draw mission')
 page.fill('#answer','123.45')
 click('summary')
 page.select_option('#language','ms')
 assert page.input_value('#answer')=='123.45' and ev('document.querySelector("details").open')
 solve()
 fit()
 assert 'Misi selesai' in page.inner_text('#result')
 page.select_option('#language','en')
 assert 'Mission clear' in page.inner_text('#result')
 page.select_option('#language','ms')
 ev("""async()=>{mode='Practice';for(const a of all)for(let j=0;j<3;j++){
 start(a,j);await Promise.resolve()
 const [title,story,label,choice,why]=malayRows[a.id]
 const check=(s)=>{if(!document.querySelector('article').textContent.includes(s))throw Error(a.title+' missing '+s)}
 check(title);check(story.replaceAll('@',a.xs[j]));check(label);check(msChapters[a.code])
 $('answer').value=a.answers[j];$('calc').requestSubmit();await Promise.resolve();check(choice)
 finish(!meets(a,j));await Promise.resolve();check('Cuba lagi')
 finish(meets(a,j));await Promise.resolve();check(why);check('Misi selesai')
 if(document.documentElement.scrollWidth>innerWidth)throw Error('overflow '+title)
 }}""")
 assert not errors,errors
 print('321 Malay UI runs and language persistence passed')
