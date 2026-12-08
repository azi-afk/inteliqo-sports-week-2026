B='/private/tmp/claude-501/s/830626822600/scratchpad/build3d/'
def patch(f,pairs):
    s=open(B+f).read()
    for o,n in pairs:
        assert s.count(o)==1,(f,o[:70],s.count(o))
        s=s.replace(o,n)
    open(B+f,'w').write(s)

patch('scene.js',[
 (" {k:'board',st:7,t:.89,b:'b-fin',side:1}",
  " {k:'board',st:6,t:.845,b:'b-std',side:1},\n {k:'board',st:7,t:.89,b:'b-fin',side:1}"),
])

STD_BOARD = '''<div id="b-std"><div class="lb">Stage 07 · Live standings</div><h2>Who's winning</h2><p class="stdlead" id="stdLead">No points yet</p><div class="stand" id="stand"></div><p class="stdnote" id="stdNote">The table fills in as inter-House results come in.</p><div class="acts"><button class="pill" data-open="cup">How points work</button></div></div>
'''
GLUE = r"""
/* ---------- live House standings ---------- */
const HS=[['White','#f7f5f0','#1d0430'],['Black','#141414','#ffffff'],['Purple','#7c3fd1','#ffffff'],['Gold','#f2c230','#2a1a00']];
let STD=HS.map(h=>({n:h[0],p:0,pl:null,w:null})),stdAt=null;
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}}[c]));
function drawStd(){{const el=document.getElementById('stand');if(!el)return;
 const rows=[...STD].sort((a,b)=>b.p-a.p||HS.findIndex(h=>h[0]===a.n)-HS.findIndex(h=>h[0]===b.n));const max=Math.max(1,...rows.map(r=>r.p));const any=rows.some(r=>r.p>0);
 let rank=0,prev=null;el.innerHTML=rows.map((r,i)=>{{if(r.p!==prev){{rank=i+1;prev=r.p}}const h=HS.find(x=>x[0]===r.n);const lead=any&&rank===1;
  const sub=(r.pl!==null||r.w!==null)?`<small>${{r.pl!==null?'Played '+esc2(r.pl):''}}${{r.pl!==null&&r.w!==null?' · ':''}}${{r.w!==null?'Won '+esc2(r.w):''}}</small>`:'';
  return `<div class="sr${{lead?' lead':''}}"><span class="rk">${{any?rank:'–'}}</span><span class="hn"><span class="hc" style="background:${{h[1]}};color:${{h[2]}}">${{h[0]}}</span>${{sub}}</span><span class="bar"><i style="width:${{any?(r.p/max*100).toFixed(1):0}}%;background:${{h[1]}}"></i></span><b class="pt">${{esc2(r.p)}}</b></div>`}}).join('');
 const L=document.getElementById('stdLead'),N=document.getElementById('stdNote');
 if(!any){{L.textContent='No points yet';N.textContent='The table fills in as inter-House results come in.'}}
 else{{const top=rows.filter(r=>r.p===rows[0].p);if(top.length>1)L.textContent=top.map(r=>r.n).join(' & ')+' are level on top';else{{const gap=rows[0].p-rows[1].p;L.textContent=`${{rows[0].n}} House leads by ${{gap}} point${{gap===1?'':'s'}}`}}
  N.textContent=stdAt?'Updated '+stdAt.toLocaleString('en-GB',{{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}}):'Live from the results sheet.'}}}}
function csv2(t){{const R=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){{const c=t[i];if(q){{if(c=='"'){{if(t[i+1]=='"'){{f+='"';i++}}else q=false}}else f+=c}}else if(c=='"')q=true;else if(c==','){{r.push(f);f=''}}else if(c=='\n'){{r.push(f);R.push(r);r=[];f=''}}else if(c!='\r')f+=c}}if(f!==''||r.length){{r.push(f);R.push(r)}}return R}}
async function pullStd(){{try{{const r=await fetch('https://docs.google.com/spreadsheets/d/1ETUkCyewpOHez6MwWZ0XEc1JFV7ixPPKWekJcwGwgrw/gviz/tq?tqx=out:csv&headers=1&sheet=Standings&t='+Date.now(),{{cache:'no-store'}});if(!r.ok)return;
 const T=csv2(await r.text());if(T.length<2)return;const hd=T[0].map(x=>x.trim().toLowerCase());const ci=k=>hd.findIndex(x=>x===k||x.startsWith(k));
 const iH=ci('house'),iP=ci('point');if(iH<0||iP<0)return;const iPl=ci('played'),iW=ci('won');
 const next=HS.map(h=>({{n:h[0],p:0,pl:null,w:null}}));let hit=0;
 T.slice(1).forEach(row=>{{const nm=String(row[iH]||'').trim().toLowerCase().replace(/\s*house$/,'');const o=next.find(x=>x.n.toLowerCase()===nm);if(!o)return;const p=parseFloat(String(row[iP]).replace(/[^0-9.\-]/g,''));o.p=isFinite(p)?p:0;
  if(iPl>=0&&String(row[iPl]).trim()!=='')o.pl=String(row[iPl]).trim();if(iW>=0&&String(row[iW]).trim()!=='')o.w=String(row[iW]).trim();hit++}});
 if(!hit)return;STD=next;stdAt=new Date();drawStd()}}catch(e){{}}}}
drawStd();pullStd();setInterval(pullStd,60000);
"""
patch('make.py',[
 ('<div id="b-fin">', STD_BOARD+'<div id="b-fin">'),
 ("(14,'House Cup','14-14'),(15,'Finish','15-15')]", "(14,'House Cup','14-14'),(15,'Standings','15-15'),(16,'Finish','16-16')]"),
 ("(15,'42.195K','Finish','Rulebook and contacts',7)]", "(15,'40K','Standings','Who is winning right now',6),(16,'42.195K','Finish','Rulebook and contacts',7)]"),
 ("window.__onStop(0);", "window.__onStop(0);\n{stdjs}"),
 ("scene=open(B+'build3d/scene.js').read()", "scene=open(B+'build3d/scene.js').read()\nstdjs=open(B+'build3d/std.js').read()"),
])

open(B+'bib.css','a').write('''
/* ---------- standings board ---------- */
.board .stdlead{font:900 30px/1.1 var(--display);font-stretch:72%;text-transform:uppercase;color:#f2c230;margin:-4px 0 16px;letter-spacing:.01em}
.board .stand{display:grid;gap:10px;margin:0 0 14px}
.board .sr{display:grid;grid-template-columns:34px 128px 1fr 76px;align-items:center;gap:16px;padding:12px 16px;border-radius:12px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09)}
.board .sr.lead{border-color:rgba(242,194,48,.8);background:linear-gradient(90deg,rgba(242,194,48,.14),rgba(242,194,48,.03));box-shadow:0 0 0 1px rgba(242,194,48,.25),0 10px 30px -14px rgba(242,194,48,.6)}
.board .sr .rk{font:900 34px/1 var(--display);font-stretch:68%;color:#8e7aa6;text-align:center}
.board .sr.lead .rk{color:#f2c230}
.board .sr .hn{display:flex;flex-direction:column;gap:5px}
.board .sr .hc{font:900 17px/1 var(--display);text-transform:uppercase;letter-spacing:.05em;padding:8px 10px 7px;border-radius:6px;text-align:center;box-shadow:inset 0 0 0 1px rgba(255,255,255,.25)}
.board .sr small{font:600 10.5px/1 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--dust);text-align:center}
.board .sr .bar{height:14px;border-radius:99px;background:rgba(255,255,255,.08);overflow:hidden}
.board .sr .bar i{display:block;height:100%;min-width:0;border-radius:inherit;box-shadow:inset 0 0 0 1px rgba(255,255,255,.4);transition:width 1.1s cubic-bezier(.2,.8,.2,1)}
.board .sr .pt{font:900 46px/1 var(--display);font-stretch:66%;text-align:right;color:#fff;font-variant-numeric:tabular-nums}
.board .sr.lead .pt{color:#f2c230}
.board .stdnote{font:600 12px/1.4 var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--dust);margin:0 0 18px}
body.narrow .board .stdlead{font-size:24px}
body.narrow .board .sr{grid-template-columns:22px 84px 1fr 46px;gap:10px;padding:9px 10px}
body.narrow .board .sr .rk{font-size:26px}
body.narrow .board .sr .hc{font-size:13px;padding:6px 6px 5px}
body.narrow .board .sr .pt{font-size:34px}
body.narrow .board .sr .bar{height:10px}
''')
print('ok')
