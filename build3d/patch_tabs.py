B='/private/tmp/claude-501/s/830626822600/scratchpad/build3d/'
def patch(f,pairs):
    s=open(B+f).read()
    for o,n in pairs:
        assert s.count(o)==1,(f,o[:70],s.count(o))
        s=s.replace(o,n)
    open(B+f,'w').write(s)

# ---------- make.py: tabs, sports menu, new bib ----------
TABS_PY = r'''
tabdef=[(0,'Start','0-0'),(1,'How it works','1-1'),(2,'Dates','2-2'),(3,'Venues','3-3'),(None,'Sports','4-13'),(14,'House Cup','14-14'),(15,'Finish','15-15')]
chev='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>'
tabs=''.join((f'<button data-go="{i}" data-r="{r}">{n}</button>' if i is not None else f'<button id="spBtn" data-r="{r}" aria-expanded="false" aria-controls="spMenu">{n}{chev}</button>') for i,n,r in tabdef)
spk=[(5,'futsal','Football'),(6,'cricket','Cricket'),(7,'badminton','Badminton'),(8,'tt','Table Tennis'),(9,'chess','Chess'),(10,'carrom','Carrom'),(11,'snakes','Snakes & Ladders'),(12,'tug','Tug of War'),(13,'desk','Escalation Desk')]
spmenu='<button class="all" data-go="4"><b>All nine competitions</b><small>How the league works</small></button><div class="spg">'+''.join(f'<button data-go="{i}"><svg viewBox="0 0 48 48">{ic[k]}</svg><b>{html.escape(n)}</b></button>' for i,k,n in spk)+'</div>'
'''
BIB_PIN = r'''pin='<svg class="pin {c}" viewBox="0 0 70 20" aria-hidden="true"><defs><linearGradient id="sg{c}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".5" stop-color="#aab1b9"/><stop offset="1" stop-color="#6d747c"/></linearGradient></defs><path d="M10 7.5H56" stroke="url(#sg{c})" stroke-width="2" stroke-linecap="round"/><path d="M10 12.5H52" stroke="#8b939b" stroke-width="2" stroke-linecap="round"/><path d="M10 7.5a2.5 2.5 0 1 0 0 5" fill="none" stroke="url(#sg{c})" stroke-width="2.2"/><circle cx="7" cy="10" r="4.6" fill="none" stroke="url(#sg{c})" stroke-width="1.8"/><rect x="50" y="4" width="15" height="12" rx="4" fill="url(#sg{c})" stroke="#5f666d" stroke-width=".8"/><rect x="53" y="7" width="9" height="2" rx="1" fill="#fff" opacity=".7"/></svg><i class="hole {c}"></i>'
'''
patch('make.py',[
 ("pin='<svg class=\"pin {c}\" viewBox=\"0 0 46 14\"", "pin0='<svg class=\"pin {c}\" viewBox=\"0 0 46 14\""),
 ("pins=''.join(", BIB_PIN.strip()+"\n"+TABS_PY+"\npins=''.join("),
 # top bar stays; tabs strip + sports menu after header
 ('<span aria-hidden="true">↗</span></button></header>',
  '<span aria-hidden="true">↗</span></button></header>\n<nav id="tabs" aria-label="Jump to a section"><div class="tw">{tabs}</div></nav><div id="spMenu" hidden>{spmenu}</div>'),
 # new bib
 ('''<div class="xbib"><div class="sway">{pins}
 <div class="xb-top"><b>Inteliqo Sports Week</b><small>Official participant · House edition</small></div>
 <div class="xb-mid"><div class="wave">HOUSE <b>×4</b></div><span></span><div class="bar" aria-hidden="true"></div></div>
 <div class="xb-num">2026</div><div class="xb-cap">8 → 26 December · Lahore</div>
 <div class="houses4"><i style="background:#f7f5f0;color:#1b1b1b;box-shadow:inset 0 0 0 1.5px #1d0430">White</i><i style="background:#141414;color:#fff">Black</i><i style="background:#9b6be0;color:#fff">Purple</i><i style="background:#f2c230;color:#2a1a00">Gold</i></div>
 <div class="xb-foot"><img src="{logo}" alt=""><span class="bx">HOUSE CUP</span><em>&amp; Games</em></div></div></div></div>''',
 '''<div class="xbib"><div class="sway">
 <div class="xb-main">
  <div class="xb-top"><div class="xb-tl"><span>Official participant</span><span>House edition</span></div><b>Inteliqo Sports Week</b><div class="xb-tl"><span>Lahore</span><span>Dec 2026</span></div></div>
  <div class="xb-body">
   <div class="xb-mid"><div class="stamp"><small>House</small><b>×4</b></div><div class="bc"><div class="bar" aria-hidden="true"></div><small>IQ · 0826 · 2026</small></div></div>
   <div class="xb-num" aria-label="2026">2026</div>
   <div class="xb-cap"><span>8 → 26 December</span><i></i><span>Lahore</span></div>
   <div class="houses4"><i class="w">White</i><i class="b">Black</i><i class="p">Purple</i><i class="g">Gold</i></div>
  </div>
 </div>
 <div class="xb-stub"><span class="tear" aria-hidden="true">✂ Keep this · tear here</span><img src="{logo}" alt=""><span class="bx">House Cup</span><em>&amp; Games</em></div>
 {pins}</div></div></div>'''),
 # glue JS: tabs + sports menu
 ("const map=document.getElementById('map');",
  r"""const spB=document.getElementById('spBtn'),spM=document.getElementById('spMenu');
function spClose(){{spM.hidden=true;spB.setAttribute('aria-expanded','false')}}
function spOpen(){{const r=spB.getBoundingClientRect();spM.hidden=false;if(innerWidth>640){{spM.style.left=Math.min(innerWidth-spM.offsetWidth-12,Math.max(12,r.left+r.width/2-spM.offsetWidth/2))+'px'}}else spM.style.left='';spM.style.top=(r.bottom+10)+'px';spB.setAttribute('aria-expanded','true')}}
spB.addEventListener('click',e=>{{e.stopPropagation();spM.hidden?spOpen():spClose()}});
document.addEventListener('click',e=>{{const g=e.target.closest('[data-go]');if(g){{spClose();window.__go&&window.__go(+g.dataset.go);return}}if(!e.target.closest('#spMenu'))spClose()}});
addEventListener('resize',spClose);
const tabBtns=[...document.querySelectorAll('#tabs [data-r]')].map(b=>{{const [a,z]=b.dataset.r.split('-').map(Number);return [b,a,z]}});
window.__onStop=k=>{{tabBtns.forEach(([b,a,z])=>{{const on=k>=a&&k<=z;if(b.classList.contains('on')!==on){{b.classList.toggle('on',on);if(on)b.scrollIntoView({{block:'nearest',inline:'center',behavior:'smooth'}})}}}})}};
window.__onStop(0);
const map=document.getElementById('map');"""),
 ("addEventListener('keydown',e=>{{if(e.key==='Escape'){{map.classList.remove('on');closeD()}}}});",
  "addEventListener('keydown',e=>{{if(e.key==='Escape'){{map.classList.remove('on');closeD();spClose()}}}});"),
])

# ---------- scene.js: quick start + stop callback ----------
patch('scene.js',[
 ("window.__restart=()=>{",
  "window.__go=i=>{if(!started){if(!document.body.classList.contains('ready'))return;setSound(false);startLamps.forEach(([l,g])=>{l.material.color.setHex(0xf2c230);g.material.color.setHex(0xf2c230)});started=true;runStart=performance.now();document.body.classList.add('running');document.body.classList.remove('starting')}window.__jump(i)};\nwindow.__restart=()=>{"),
 ("const ki=Math.round(clamp(s,0,N-1)),stop=STOPS[ki],near=Math.abs(s-ki)<.32;",
  "const ki=Math.round(clamp(s,0,N-1)),stop=STOPS[ki],near=Math.abs(s-ki)<.32;if(ki!==lastKi){lastKi=ki;window.__onStop&&window.__onStop(ki)}"),
 ("lastStage=-1,", "lastStage=-1,lastKi=0,"),
])
print('ok')
