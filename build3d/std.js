
/* ---------- live House standings ---------- */
const HS=[['White','#f7f5f0','#1d0430'],['Black','#141414','#ffffff'],['Purple','#7c3fd1','#ffffff'],['Gold','#f2c230','#2a1a00']];
let STD=HS.map(h=>({n:h[0],p:0,pl:null,w:null})),stdAt=null;
const esc2=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function drawStd(){const el=document.getElementById('stand');if(!el)return;
 const rows=[...STD].sort((a,b)=>b.p-a.p||HS.findIndex(h=>h[0]===a.n)-HS.findIndex(h=>h[0]===b.n));const max=Math.max(1,...rows.map(r=>r.p));const any=rows.some(r=>r.p>0);
 let rank=0,prev=null;el.innerHTML=rows.map((r,i)=>{if(r.p!==prev){rank=i+1;prev=r.p}const h=HS.find(x=>x[0]===r.n);const lead=any&&rank===1;
  const sub=(r.pl!==null||r.w!==null)?`<small>${r.pl!==null?'Played '+esc2(r.pl):''}${r.pl!==null&&r.w!==null?' · ':''}${r.w!==null?'Won '+esc2(r.w):''}</small>`:'';
  return `<div class="sr${lead?' lead':''}"><span class="rk">${any?rank:'–'}</span><span class="hn"><span class="hc" style="background:${h[1]};color:${h[2]}">${h[0]}</span>${sub}</span><span class="bar"><i style="width:${any?(r.p/max*100).toFixed(1):0}%;background:${h[1]}"></i></span><b class="pt">${esc2(r.p)}</b></div>`}).join('');
 const L=document.getElementById('stdLead'),N=document.getElementById('stdNote');
 if(!any){L.textContent='No points yet';N.textContent='The table fills in as inter-House results come in.'}
 else{const top=rows.filter(r=>r.p===rows[0].p);if(top.length>1)L.textContent=top.map(r=>r.n).join(' & ')+' are level on top';else{const gap=rows[0].p-rows[1].p;L.textContent=`${rows[0].n} House leads by ${gap} point${gap===1?'':'s'}`}
  N.textContent=stdAt?'Updated '+stdAt.toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'}):'Live from the results sheet.'}}
function csv2(t){const R=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){r.push(f);f=''}else if(c=='\n'){r.push(f);R.push(r);r=[];f=''}else if(c!='\r')f+=c}if(f!==''||r.length){r.push(f);R.push(r)}return R}
async function pullStd(){try{const r=await fetch('https://docs.google.com/spreadsheets/d/1E0m5k_f8dr9jpLUuSkcu6VGFYvVk5hTbJzj24YTpQ14/gviz/tq?tqx=out:csv&headers=1&sheet=Standings&t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
 const T=csv2(await r.text());if(T.length<2)return;const hd=T[0].map(x=>x.trim().toLowerCase());const ci=k=>hd.findIndex(x=>x===k||x.startsWith(k));
 const iH=ci('house'),iP=ci('point');if(iH<0||iP<0)return;const iPl=ci('played'),iW=ci('won');
 const next=HS.map(h=>({n:h[0],p:0,pl:null,w:null}));let hit=0;
 T.slice(1).forEach(row=>{const nm=String(row[iH]||'').trim().toLowerCase().replace(/\s*house$/,'');const o=next.find(x=>x.n.toLowerCase()===nm);if(!o)return;const p=parseFloat(String(row[iP]).replace(/[^0-9.\-]/g,''));o.p=isFinite(p)?p:0;
  if(iPl>=0&&String(row[iPl]).trim()!=='')o.pl=String(row[iPl]).trim();if(iW>=0&&String(row[iW]).trim()!=='')o.w=String(row[iW]).trim();hit++});
 if(!hit)return;STD=next;stdAt=new Date();drawStd()}catch(e){}}
drawStd();pullStd();setInterval(pullStd,60000);

/* ---------- master sheet Schedule -> site rows ----------
   Sheet columns: Date | Day | Time | What happens | Where | In charge | Status
   Site rows:     [day, event, competition, start, end, venue, type] */
function normSched(T){
 const out=[];
 const fmt=x=>x.h+':'+String(x.mi).padStart(2,'0')+' '+x.ap+'M';
 const val=x=>x.h%12+(x.ap==='P'?12:0)+x.mi/60;
 const times=t=>{const k=[...String(t||'').matchAll(/(\d{1,2})(?::(\d{2}))?\s*(?:([AaPp])[Mm])?/g)].map(m=>({h:+m[1],mi:+(m[2]||0),ap:(m[3]||'').toUpperCase()}));
  if(!k.length)return ['',''];const a=k[0],b=k[1];
  if(b&&!b.ap)b.ap=a.ap;
  if(!a.ap&&b&&b.ap){a.ap=b.ap;if(val(a)>val(b))a.ap=b.ap==='P'?'A':'P'}
  if(!a.ap)a.ap='A';
  return [fmt(a),b&&b.ap?fmt(b):'']};
 const BASES=[/table tennis/i,/football/i,/cricket/i,/badminton/i,/chess/i,/carrom/i,/snakes/i,/tug of war/i,/escalation desk/i];
 const one=(ev0,d,st,en,venue,fin)=>{
  let ev=ev0.replace(/^FINALE:\s*/i,'').trim();const g=ev.match(/\((women's|men's)\)/i);
  ev=ev.replace(/\s*\([^)]*\)/g,' ').replace(/\s+/g,' ').trim();
  if(g)ev=g[1][0].toUpperCase()+g[1].slice(1).toLowerCase()+' '+ev;
  const gen=/^women's\b/i.test(ev)?"Women's ":/^men's\b/i.test(ev)?"Men's ":'';
  let comp='';
  if(/table tennis/i.test(ev))comp=gen+'Table Tennis';else if(/badminton/i.test(ev))comp=gen+'Badminton';
  else if(/football/i.test(ev))comp='Football';else if(/cricket/i.test(ev))comp='Cricket';else if(/chess/i.test(ev))comp='Chess';
  else if(/carrom/i.test(ev))comp='Carrom';else if(/snakes/i.test(ev))comp='Snakes & Ladders';else if(/tug of war/i.test(ev))comp='Tug of War';
  else if(/escalation desk/i.test(ev))comp='Escalation Desk';
  const type=fin?'Finale':comp?'Game day':d<=10?'Build-up':d<=15?'Stage 1':'Game day';
  out.push([String(d),ev,comp,st,en,venue,type])};
 T.forEach(r=>{const m=String(r[0]||'').match(/(\d{1,2})\s*[A-Za-z]{3}/);if(!m||!/dec/i.test(String(r[0])))return;const d=+m[1];if(!(d>=1&&d<=31))return;
  const raw=String(r[3]||'').trim();if(!raw)return;const [st,en]=times(r[2]);const venue=String(r[4]||'').trim().replace(/\barea\b/g,'Area');const fin=/^FINALE:/i.test(raw);
  const nb=BASES.filter(b=>b.test(raw)).length;
  if(nb>1&&/\sand\s/i.test(raw))raw.replace(/^FINALE:\s*/i,'').split(/\s+and\s+/i).forEach(p=>one(p,d,st,en,venue,fin));else one(raw,d,st,en,venue,fin)});
 return out}
