import re,sys,html
import os
B=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
src=open(B+'build/index.html').read()
css_old=src[src.find('<style>')+7:src.find('</style>')]
shell=open(B+'build3d/shell.css').read()+'\n'+open(B+'build3d/bib.css').read()
scene=open(B+'build3d/scene.js').read()
stdjs=open(B+'build3d/std.js').read()
mcjs=open(B+'build3d/mc.js').read()
# pieces from restyled page
notice=re.search(r'<div class="notice".*?</div></div>',src,re.S).group(0)
guide=src[src.find('<nav class="tabs"'):src.find('</footer>')+9]
script=src[src.find('<script>',src.find('</footer>')):src.rfind('</script>')+9]
imgs=re.findall(r'data:image/png;base64,[A-Za-z0-9+/=]+',src)
logo=next(i for i in imgs if len(i)>35000) if any(len(i)>35000 for i in imgs) else imgs[0]
# icons
ic=dict(re.findall(r"^ (\w+):'(.*?)',?$",script,re.M))
need=['futsal','cricket','badminton','tt','chess','carrom','snakes','tug','desk']
names=['Football','Cricket','Badminton','Table Tennis','Chess','Carrom','Snakes & Ladders','Tug of War','Escalation Desk']
assert all(k in ic for k in need),[k for k in need if k not in ic]
sports=''.join(f'<div><svg viewBox="0 0 48 48">{ic[k]}</svg><b>{html.escape(n)}</b></div>' for k,n in zip(need,names))
pin0='<svg class="pin {c}" viewBox="0 0 46 14" aria-hidden="true"><path d="M5 7h34a5 5 0 1 0 0-.1" fill="none" stroke="#9aa0a6" stroke-width="1.6"/><path d="M3 4h12v6H3z" fill="#c7ccd1"/><circle cx="40" cy="7" r="4.2" fill="none" stroke="#c7ccd1" stroke-width="1.6"/></svg>'
pin='<svg class="pin {c}" viewBox="0 0 70 20" aria-hidden="true"><defs><linearGradient id="sg{c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".5" stop-color="#aab1b9"/><stop offset="1" stop-color="#6d747c"/></linearGradient></defs><path d="M10 7.5H56" stroke="url(#sg{c})" stroke-width="2" stroke-linecap="round"/><path d="M10 12.5H52" stroke="#8b939b" stroke-width="2" stroke-linecap="round"/><path d="M10 7.5a2.5 2.5 0 1 0 0 5" fill="none" stroke="url(#sg{c})" stroke-width="2.2"/><circle cx="7" cy="10" r="4.6" fill="none" stroke="url(#sg{c})" stroke-width="1.8"/><rect x="50" y="4" width="15" height="12" rx="4" fill="url(#sg{c})" stroke="#5f666d" stroke-width=".8"/><rect x="53" y="7" width="9" height="2" rx="1" fill="#fff" opacity=".7"/></svg><i class="hole {c}"></i>'

tabdef=[(0,'Start','0-0'),(1,'How it works','1-1'),(2,'Dates','2-2'),(3,'Venues','3-3'),(None,'Sports','4-13'),(14,'House Cup','14-14'),(15,'Standings','15-15'),(16,'Finish','16-16')]
chev='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
tabs=''.join((f'<button data-go="{i}" data-r="{r}">{n}</button>' if i is not None else f'<button id="spBtn" data-r="{r}" aria-expanded="false" aria-controls="spMenu">{n}{chev}</button>') for i,n,r in tabdef)
spk=[(5,'futsal','Football'),(6,'cricket','Cricket'),(7,'badminton','Badminton'),(8,'tt','Table Tennis'),(9,'chess','Chess'),(10,'carrom','Carrom'),(11,'snakes','Snakes & Ladders'),(12,'tug','Tug of War'),(13,'desk','Escalation Desk')]
spmenu='<button class="all" data-go="4"><b>All nine competitions</b><small>How the league works</small></button><div class="spg">'+''.join(f'<button data-go="{i}"><svg viewBox="0 0 48 48">{ic[k]}</svg><b>{html.escape(n)}</b></button>' for i,k,n in spk)+'</div>'

pins=''.join(pin.format(c=c) for c in 'abcd')
tabs+='<button class="mct" data-mc="live"><i aria-hidden="true"></i>Matches</button>'
import json
NAVT=json.dumps(['Start','Win your House first','The calendar','Venues','The competitions','Football','Cricket','Badminton','Table Tennis','Chess','Carrom','Snakes & Ladders','Tug of War','Escalation Desk','House Cup','Standings','Finish'])
STOPLIST=[(0,'00K','Start','Who we are and what is next',0),(1,'05K','Win your House first','How the two stages work',1),(2,'08K','The calendar','Every date, 8 to 26 December',2),(3,'11K','Venues','Where to show up',3),(4,'14K','The competitions','Nine ways to win',4),(13,'36K','Escalation Desk','Speak, pitch, spell',5),(14,'39K','House Cup','How one House lifts it',6),(15,'40K','Standings','Who is winning right now',6),(16,'42.195K','Finish','Rulebook and contacts',7)]
subs=[(5,'Football'),(6,'Cricket'),(7,'Badminton'),(8,'Table Tennis'),(9,'Chess'),(10,'Carrom'),(11,'Snakes & Ladders'),(12,'Tug of War')]
ml=''
for i,k,n,d,st in STOPLIST:
  ml+=f'<li><button data-i="{i}" data-st="{st}"><i>{k}</i><span><b>{n}</b><small>{d}</small></span></button></li>'
  if st==4: ml+='<li class="sub">'+''.join(f'<button data-i="{j}" data-st="-1"><b>{html.escape(nm)}</b></button>' for j,nm in subs)+'</li>'
prof='''<div class="profw"><svg class="prof" viewBox="0 0 640 150" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="pf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2c230" stop-opacity=".22"/><stop offset="1" stop-color="#f2c230" stop-opacity="0"/></linearGradient></defs>
<g stroke="rgba(255,255,255,.08)"><line x1="0" y1="37" x2="640" y2="37"/><line x1="0" y1="75" x2="640" y2="75"/><line x1="0" y1="112" x2="640" y2="112"/></g>
<path d="M80 128 L240 104 L400 66 L560 22 L560 150 L80 150Z" fill="url(#pf)"/><path d="M80 128 L240 104 L400 66 L560 22" fill="none" stroke="#f2c230" stroke-width="4" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>
<div class="pdots"><i style="left:12.5%;top:85.3%"></i><i style="left:37.5%;top:69.3%"></i><i style="left:62.5%;top:44%"></i><i class="end" style="left:87.5%;top:14.7%"></i></div></div>
<div class="plab"><div><b>Build-up</b><span>8–10 Dec</span></div><div><b>Stage 1</b><span>11–15 Dec</span></div><div><b>Stage 2</b><span>16–25 Dec</span></div><div><b>Finale</b><span>Sat 26 Dec</span></div></div>'''
days=[('16','Wed',"Women's Table Tennis",'12 AM · Smoke Area'),('17','Thu','Chess · Snakes & Ladders','12–4 AM · Smoke Area'),('19','Sat',"Women's Badminton · Football league",'from 12:30 PM · Common Grounds'),('20','Sun',"Cricket league · Men's Badminton",'from 12 PM · Common Grounds'),('23','Wed',"Men's Table Tennis · Carrom",'12–4 AM · Smoke & Gaming'),('25','Fri','Escalation Desk','from 12 AM · Gaming Area'),('26','Sat','Finals, Tug of War & House Cup','12–5 PM · Common Grounds')]
daysh=''.join(f'<div><b>{d}<small>{w}</small></b><span>{html.escape(n)}</span><em>{html.escape(x)}</em></div>' for d,w,n,x in days)
boards=f'''<div id="boards">
<div id="b-how"><div class="lb">Stage 02 · How the week works</div><h2>Win your House first</h2>{prof}
 <div class="row2"><div class="cell"><b>Intra-House</b><span>Stage 1 · 11 to 15 Dec</span><small>Each House picks its line-up in its own trials, run by its colour lead and sports coordinators.</small></div><div class="cell"><b>Inter-House</b><span>Stage 2 · 16 to 26 Dec</span><small>House winners take on the other three. League tables decide the finalists.</small></div></div>
 <div class="acts"><button class="pill" data-open="stages">Read the full plan</button></div></div>
<div id="b-cal"><div class="lb">Stage 03 · December 2026</div><h2>Mark the dates</h2><div class="days">{daysh}</div><p style="font-size:14px">Night games at 12 AM start as the previous evening's shift rolls past midnight.</p><div class="acts"><button class="pill" data-open="calendar">Open the calendar</button></div></div>
<div id="b-ven"><div class="lb">Stage 04 · Venues</div><h2>Where to show up</h2><div class="ven">
 <div><span>Outdoor · weekends</span><b>Common Grounds Lahore</b><small>Football, Cricket, Badminton, Tug of War, Finale & closing ceremony</small></div>
 <div><span>Inteliqo office · night shift</span><b>Smoke Area</b><small>Chess, Table Tennis, Human-size Snakes & Ladders</small></div>
 <div><span>Inteliqo office · night shift</span><b>Gaming Area</b><small>Carrom, Escalation Desk</small></div></div>
 <div class="acts"><a class="pill" href="https://www.google.com/maps/search/?api=1&amp;query=Common+Grounds+Lahore+Defence+Road" target="_blank" rel="noopener">Common Grounds in Maps ↗</a><button class="pill ghost" data-open="venues">All venue details</button></div></div>
<div id="b-comp"><div class="lb">Stage 05 · Inter-House</div><h2>Nine ways to win</h2><p>League sports work the same way: every House meets the other three once, then the top two meet in the final. Keep running to see each one.</p><div class="sports">{sports}</div><div class="acts"><button class="pill" data-open="events">Formats & line-ups</button></div></div>
<div id="b-std"><div class="lb">Stage 07 · Live standings</div><h2>Who's winning</h2><p class="stdlead" id="stdLead">No points yet</p><div class="stand" id="stand"></div><p class="stdnote" id="stdNote">The table fills in as inter-House results come in.</p><div class="acts"><button class="pill" data-mc="res">Matches &amp; results</button><button class="pill ghost" data-open="cup">How points work</button></div></div>
<div id="b-fin"><div class="lb">Stage 08 · Finish</div><h2>See you at the finish line</h2><div class="big"><b>Sat 26</b><span style="color:var(--dust)">Closing ceremony &amp; House Cup<br>4 PM · Common Grounds</span></div><p>Every team member is expected at the venue on event days, players and supporters alike. Your cheering counts for your House.</p>
 <div class="acts"><button class="pill" data-open="rules" data-rules="1">Open the rulebook</button><button class="pill ghost" data-mc="lu">Line-ups &amp; matches</button><button class="pill ghost" data-restart="1">Run it again</button></div>
 <p style="font-size:14px;margin:16px 0 0">Questions: Muhammad Owais, HR Department · 0309 6674613</p></div>
</div>'''
body=f'''<body class="x">
<div id="gl"></div><div id="css3d"></div><div id="spacer"></div>
<div id="progline"><div id="prog"></div></div>
<header id="top"><a class="id" href="#" data-home="1"><img src="{logo}" alt="Inteliqo"><span>Sports Week 2026</span></a><span class="sp"></span>
 <button class="tb snd" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg><span>Sound off</span></button>
 <button class="tb" id="mapBtn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 21c-3 0-3-5 0-6s10 0 10-5-6-5-6-7"/><circle cx="11" cy="3" r="1.5"/></svg><span class="lbl">Course map</span></button>
 <button class="tb pri" data-open="stages"><span class="lbl">Full guide</span><span aria-hidden="true">↗</span></button></header>
<nav id="tabs" aria-label="Jump to a section"><div class="tw">{tabs}</div></nav><div id="spMenu" hidden>{spmenu}</div>
<div id="intro"><div class="xbibw"><div class="xbib"><div class="sway">
 <div class="xb-main">
  <div class="xb-top"><b>Inteliqo Sports Week</b><small>Official participant <i></i> House edition</small></div>
  <div class="xb-body">
   <div class="xb-mid"><div class="stamp"><small>House</small><b>×4</b></div><div class="bc"><div class="bar" aria-hidden="true"></div><small>IQ · 0826 · 2026</small></div></div>
   <div class="xb-num" aria-label="2026">2026</div>
   <div class="xb-cap"><span>8 → 26 December</span><i></i><span>Lahore</span></div>
   <div class="houses4"><i class="w">White</i><i class="b">Black</i><i class="p">Purple</i><i class="g">Gold</i></div>
  </div>
 </div>
 <div class="xb-stub"><span class="tear" aria-hidden="true">✂ Keep this · tear here</span><img src="{logo}" alt=""><span class="bx">House Cup</span><em>&amp; Games</em></div>
 {pins}</div></div></div>
 <button class="go" id="go" disabled><span class="gi"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg></span><span class="gt">Warming up…</span></button></div>
<div id="s0"><p>From 8 to 26 December, every Inteliqo team member wears a House colour. Win inside your House first, then take on the other three.</p><p class="sm">Four Houses · two stages · nine competitions · one House Cup.</p><div class="cdbox" id="cdbox"></div><div class="hint"><i></i><span class="ms">Scroll to run the course</span><span class="tch">Swipe up to run the course</span></div><div class="keys">or press <kbd>Space</kbd> / <kbd>↓</kbd></div></div>
<aside id="sport" aria-live="polite"></aside>
<div id="hud"><svg viewBox="0 0 30 44" aria-hidden="true"><path d="M8 40c-6-6 14-8 10-16S4 16 12 4" fill="none" stroke="#f2c230" stroke-width="3" stroke-linecap="round"/><circle cx="12" cy="4" r="3" fill="#f2c230"/></svg><div><small>Stage <b id="hS">01</b>/08 · <em id="hN">Start</em></small><strong><span id="hK">00.000</span><span>km</span></strong><small>Pace <b id="hP">--:--</b> · Time <b id="hT">00:00</b></small></div></div>
{boards}
<div id="map" role="dialog" aria-modal="true" aria-label="Course map"><div class="mapc"><header><div><div class="mono" style="font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--volt)">Course map</div><h2>Jump to any stage</h2></div><button class="x" id="mapX" aria-label="Close course map">✕</button></header>
 <div class="mapg"><svg id="mapsvg" viewBox="0 0 170 420" aria-hidden="true"></svg><ul id="maplist">{ml}</ul></div>
 <div class="links"><button class="lnk" data-mc="live">Matches &amp; line-ups</button><a href="tel:+923096674613">HR · 0309 6674613</a><span style="color:var(--dust)">Built for Inteliqo Sports Week 2026</span></div></div></div>
<div id="mc" role="dialog" aria-modal="true" aria-label="Match centre" aria-hidden="true"><div class="mc-in"><div class="mc-bar"><button class="tb" id="mcBack">← Back to the course</button><span class="t">Match centre</span><span class="mc-sync" id="mcSync"></span></div><div class="mc-seg" role="tablist"><button role="tab" data-mv="live">Live &amp; next</button><button role="tab" data-mv="sched">Schedule</button><button role="tab" data-mv="res">Results</button><button role="tab" data-mv="lu">Line-ups</button></div><div class="mc-scroll" id="mcBody"></div></div></div>
<div id="nav" role="navigation" aria-label="Step through the course"><button id="navP" aria-label="Previous stop"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Back</span></button><div class="nl"><div class="nlt"><small id="navN">01 / 17</small><b id="navT">Start</b></div><div class="nd" id="navD"></div></div><button id="navX" aria-label="Next stop"><span>Next</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
<div id="dossier" aria-hidden="true"><div class="dz-bar"><button class="tb" id="dzBack">← Back to the course</button><span class="t">Full guide</span><span style="flex:1"></span><button class="tb snd" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9v6h4l5 4V5L8 9z"/></svg><span>Sound off</span></button></div>
 <div class="dz-scroll" id="dz">{notice}{guide}</div></div>
{script}
<script>
{{
const body=document.body,dz=document.getElementById('dz');
function openD(id,rules){{body.classList.add('dz-open');document.getElementById('dossier').setAttribute('aria-hidden','false');const el=id&&document.getElementById(id);requestAnimationFrame(()=>{{dz.scrollTop=el?el.offsetTop-60:0}});
 if(rules){{const b=document.getElementById('rbtn');if(b&&b.getAttribute('aria-expanded')!=='true')b.click()}}}}
function closeD(){{body.classList.remove('dz-open');document.getElementById('dossier').setAttribute('aria-hidden','true')}}
document.addEventListener('click',e=>{{const o=e.target.closest('[data-open]');if(o){{e.preventDefault();openD(o.dataset.open,o.dataset.rules)}}
 const r=e.target.closest('[data-restart]');if(r&&window.__restart)window.__restart();
 const h=e.target.closest('[data-home]');if(h){{e.preventDefault();window.__jump&&window.__jump(0)}}
 const m=e.target.closest('#maplist [data-i]');if(m){{map.classList.remove('on');window.__jump&&window.__jump(+m.dataset.i)}}}});
document.getElementById('dzBack').addEventListener('click',closeD);
dz.addEventListener('click',e=>{{const a=e.target.closest('nav.tabs a[href^="#"]');if(a){{e.preventDefault();const t=document.querySelector(a.getAttribute('href'));if(t)dz.scrollTo({{top:t.offsetTop-60,behavior:'smooth'}})}}}});
const spB=document.getElementById('spBtn'),spM=document.getElementById('spMenu');
function spClose(){{spM.hidden=true;spB.setAttribute('aria-expanded','false')}}
function spOpen(){{const r=spB.getBoundingClientRect();spM.hidden=false;if(innerWidth>640){{spM.style.left=Math.min(innerWidth-spM.offsetWidth-12,Math.max(12,r.left+r.width/2-spM.offsetWidth/2))+'px'}}else spM.style.left='';spM.style.top=(r.bottom+10)+'px';spB.setAttribute('aria-expanded','true')}}
spB.addEventListener('click',e=>{{e.stopPropagation();spM.hidden?spOpen():spClose()}});
document.addEventListener('click',e=>{{const g=e.target.closest('[data-go]');if(g){{spClose();window.__go&&window.__go(+g.dataset.go);return}}if(!e.target.closest('#spMenu'))spClose()}});
addEventListener('resize',spClose);
const tabBtns=[...document.querySelectorAll('#tabs [data-r]')].map(b=>{{const [a,z]=b.dataset.r.split('-').map(Number);return [b,a,z]}});
window.__onStop=k=>{{tabBtns.forEach(([b,a,z])=>{{const on=k>=a&&k<=z;if(b.classList.contains('on')!==on){{b.classList.toggle('on',on);if(on)b.scrollIntoView({{block:'nearest',inline:'center',behavior:'smooth'}})}}}})}};
window.__onStop(0);
{stdjs}
const map=document.getElementById('map');document.getElementById('mapBtn').addEventListener('click',()=>map.classList.add('on'));document.getElementById('mapX').addEventListener('click',()=>map.classList.remove('on'));
map.addEventListener('click',e=>{{if(e.target===map)map.classList.remove('on')}});
addEventListener('keydown',e=>{{if(e.key==='Escape'){{map.classList.remove('on');closeD();spClose()}}}});
const NAVT={NAVT};
{mcjs}
window.__open3dFail=()=>{{body.classList.add('no3d');openD()}};
setTimeout(()=>{{if(!body.classList.contains('ready'))window.__open3dFail()}},12000);
}}
</script>
<script type="importmap">{{"imports":{{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}}}</script>
<script type="module">
{scene}
</script>
</body></html>'''
head=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Inteliqo Sports Week 2026</title>
<meta name="claude:search" content="A 3D night-time running course for a company sports week between four Houses. Scrolling runs a camera along a purple stadium track past gantries, cheering crowds and animated low-poly sets for every sport: futsal, cricket, badminton, table tennis, chess, carrom, giant snakes and ladders, tug of war, a speaking desk and the House Cup trophy. Starts on a race-bib card, with a live distance readout, course map, optional crowd sound and a full guide with calendar and rulebook.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
{css_old}
{shell}
</style>
</head>
'''
open(B+'build3d/index.html','w').write(head+body)
print('ok',len(head+body))
