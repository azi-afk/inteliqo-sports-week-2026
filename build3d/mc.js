/* ---------- match centre (reads the same Google Sheet as the Line-ups & Live page) ---------- */
const MC={view:'live',h:'White',d:null,at:0,err:false};
const mcEl=document.getElementById('mc'),mcB=document.getElementById('mcBody'),mcS=document.getElementById('mcSync');
const HSN=['White','Black','Purple','Gold'];const HSC={White:['#f7f5f0','#1d0430'],Black:['#141414','#ffffff'],Purple:['#7c3fd1','#ffffff'],Gold:['#f2c230','#2a1a00']};
const hn=x=>{const s=String(x||'').trim().toLowerCase().replace(/\s*house$/,'');if(s==='golden')return 'Gold';return HSN.find(h=>h.toLowerCase()===s)||null};
const e3=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const chip=h=>h?`<span class="hc" style="background:${HSC[h][0]};color:${HSC[h][1]}">${h}</span>`:'';
const PKT=(d,h,m)=>Date.UTC(2026,11,d,h-5,m||0);
const ptm=x=>{const m=String(x||'').trim().match(/^(\d{1,2})(?::(\d{2}))?(?::\d{2})?\s*([AaPp])/);if(!m)return null;let h=+m[1]%12;if(/[Pp]/.test(m[3]))h+=12;return [h,+(m[2]||0)]};
const NK=s=>String(s).toLowerCase().replace(/[^a-z]/g,'');
const RES=x=>((MC.d||{}).results||[]).slice().reverse().find(r=>NK(r.comp)===NK(x.ev)&&(!r.round||/final/i.test(r.round)));
const WIN=r=>{const A=parseFloat(r.sa),B=parseFloat(r.sb),f=!(B>A),w=f?r.a:r.b,l=f?r.b:r.a,wn=(r.note.match(/Winner:?\s*([^.,]+)/i)||[])[1],ln=(r.note.match(/Runner-up:?\s*([^.,]+)/i)||[])[1];return `🏆 ${wn?wn.trim()+' (House '+w+')':'House '+w} won`+(ln?` · Runner-up: ${ln.trim()} (House ${l})`:'')};
const SD=x=>x.night&&!x.a23?x.d-1:x.d;
const TK=ms=>{const t=new Date(ms+5*36e5);return t.getUTCHours()<6?t.getUTCDate()-1:t.getUTCDate()};
const fD=ms=>new Date(ms).toLocaleDateString('en-GB',{timeZone:'Asia/Karachi',weekday:'short',day:'numeric',month:'short'});
const fT=ms=>new Date(ms).toLocaleTimeString('en-US',{timeZone:'Asia/Karachi',hour:'numeric',minute:'2-digit'});
const rel=ms=>{const m=Math.max(0,Math.round(ms/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return d?`${d} day${d>1?'s':''} ${h} h`:h?`${h} h ${mm} min`:`${mm} min`};
async function sheetTab(name,first,rg){const r=await fetch('https://docs.google.com/spreadsheets/d/1E0m5k_f8dr9jpLUuSkcu6VGFYvVk5hTbJzj24YTpQ14/gviz/tq?tqx=out:csv&headers=1&sheet='+encodeURIComponent(name)+(rg?'&range='+rg:'')+'&t='+Date.now(),{cache:'no-store'});if(!r.ok)throw new Error(r.status);
 const T=csv2(await r.text());const hd=(T[0]||[]).map(x=>String(x).trim().toLowerCase());if(!hd[0]||!hd[0].startsWith(first))return [];return T.slice(1).filter(x=>x.some(v=>String(v).trim()!==''))}
async function mcPull(){try{const [sc,lu,re,lv]=await Promise.all([sheetTab('Schedule','date','A4:G200').then(normSched),sheetTab('Line-ups','house'),sheetTab('Results','competition'),sheetTab('Live','status')]);
 const sched=sc.map(r=>{const d=parseInt(r[0]);if(!(d>=1&&d<=31))return null;const a=ptm(r[3]),b=ptm(r[4]);const A=a?PKT(d,a[0],a[1]):PKT(d,0,0);let B=a?(b?PKT(d,b[0],b[1]):A+3*36e5):PKT(d+1,0,0);if(B<=A)B+=864e5;
  const ev0=String(r[1]||'').trim().replace(/,?\s*\w{3} \d{1,2} night shift$/i,'');const night=a&&(a[0]<6||a[0]>=23);
  return {d,night,a23:!!(a&&a[0]>=23),ev:ev0,comp:String(r[2]||'').trim(),st:String(r[3]||'').trim(),en:String(r[4]||'').trim(),v:String(r[5]||'').trim(),type:String(r[6]||'').trim(),A,B,timed:!!a}}).filter(Boolean).sort((x,y)=>x.A-y.A);
 const lineups=lu.map(r=>({h:hn(r[0]),comp:String(r[1]||'').trim()||'House squad',g:/^sub/i.test(r[2])?'Substitutes':/^res/i.test(r[2])?'Reserves':'Main',n:String(r[3]||'').trim(),t:String(r[5]||'').trim(),fin:/^true$/i.test(String(r[4]).trim())})).filter(x=>x.h&&x.comp&&x.n);
 const results=re.map(r=>({comp:String(r[0]||'').trim(),round:String(r[1]||'').trim(),a:hn(r[2]),sa:String(r[3]||'').trim(),b:hn(r[4]),sb:String(r[5]||'').trim(),note:String(r[6]||'').trim()})).filter(x=>x.comp&&x.a&&x.b);
 const v=lv[0]||[];const st=String(v[0]||'').trim().toLowerCase();
 const live=(st==='live'||st==='paused')&&hn(v[3])&&hn(v[5])?{st,comp:String(v[1]||'').trim(),round:String(v[2]||'').trim(),a:hn(v[3]),sa:String(v[4]||'0').trim(),b:hn(v[5]),sb:String(v[6]||'0').trim(),label:String(v[7]||'').trim(),note:String(v[8]||'').trim(),ko:String(v[9]||'').trim()}:null;
 MC.d={sched,lineups,results,live};MC.at=Date.now();MC.err=false}catch(e){MC.err=true}
 window.__mcData&&MC.d&&window.__mcData(MC.d);
 document.body.classList.toggle('mc-live',!!(MC.d&&MC.d.live));if(document.body.classList.contains('mc-open'))mcRender()}
function mcRender(){document.querySelectorAll('#mc [data-mv]').forEach(b=>{const on=b.dataset.mv===MC.view;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
 mcS.textContent=MC.err&&!MC.d?"Couldn't reach the results sheet":MC.at?'Updated '+fT(MC.at):'Loading…';
 if(!MC.d){mcB.innerHTML=`<div class="mc-empty">${MC.err?'The results sheet could not be reached. Check your connection and try again.':'Loading the latest matches…'}</div>`;return}
 const D=MC.d,now=Date.now();let h='';
 if(MC.view==='live'){
  if(D.live){const L=D.live;h+=`<div class="mc-card mc-score"><div class="mc-tag ${L.st==='live'?'on':''}"><i></i>${L.st==='live'?'Live now':'Paused'}</div><div class="mc-comp">${e3(L.comp)}${L.round?' · '+e3(L.round):''}</div>
   <div class="mc-sb"><div>${chip(L.a)}</div><b>${e3(L.sa)}</b><span>–</span><b>${e3(L.sb)}</b><div>${chip(L.b)}</div></div><div class="mc-meta">${[L.label,L.ko?'Kick-off '+L.ko:'',L.note].filter(Boolean).map(e3).join(' · ')}</div></div>`}
  const games=D.sched.filter(x=>x.comp);const on=games.filter(x=>x.A<=now&&now<x.B&&!RES(x));const nx=games.find(x=>x.A>now);
  if(!D.live)h+=`<div class="mc-card mc-quiet"><b>No match is live right now</b><span>When a match starts, the score shows here and updates every 30 seconds.</span></div>`;
  on.forEach(x=>{h+=`<div class="mc-card mc-row now"><div class="mc-when"><b>On now</b><small>${x.timed?e3(x.st)+(x.en?' – '+e3(x.en):''):'All day'}</small></div><div class="mc-what"><b>${e3(x.ev)}</b><small>${e3(x.v)}</small></div></div>`});
  const tk=TK(now),tw=(x,k)=>SD(x)===k&&x.B>now,g1=games.filter(x=>tw(x,tk)),g2=games.filter(x=>SD(x)===tk+1);
  const grp=(lab,k,L,first)=>`<div class="mc-card mc-next"><div class="mc-lb">${lab}${L.some(x=>x.night)?' night':''} · ${fD(PKT(k,12))}${first&&L[0].A>now?' · starts in '+rel(L[0].A-now):''}</div>${L.map(x=>`<div class="mc-gr${RES(x)?' dn':x.A<=now?' on':''}"><b>${x.timed?e3(x.st)+(x.en?' – '+e3(x.en):''):'All day'}</b><span><strong>${e3(x.ev)}</strong><small>${e3(x.v)}</small>${RES(x)?`<em class="mc-won">${e3(WIN(RES(x)))}</em>`:''}</span></div>`).join('')}</div>`;
  if(g1.length)h+=grp(g1.some(x=>x.night)?'Tonight'.replace(' night',''):'Today',tk,g1,1).replace('Tonight night','Tonight');
  if(g2.length)h+=grp('Tomorrow',tk+1,g2,!g1.length);
  if(!g1.length&&!g2.length&&nx)h+=`<div class="mc-card mc-next"><div class="mc-lb">Next up · in ${rel(nx.A-now)}</div><h3>${e3(nx.ev)}</h3><div class="mc-meta">${fD(nx.A)}, ${nx.timed?e3(nx.st)+(nx.en?' – '+e3(nx.en):''):'All day'} · ${e3(nx.v)}</div></div>`;
  h+=`<button class="pill" data-mv="sched" style="margin-top:6px">See the full schedule</button>`;
  const rec=D.results.slice(-3).reverse();if(rec.length)h+=`<div class="mc-lb" style="margin:22px 0 10px">Latest results</div>`+rec.map(resRow).join('')}
 else if(MC.view==='sched'){h+=`<div class="mc-card mc-quiet"><b>How night games work</b><span>Night games start at 11:59 PM, during the night shift, and carry on after midnight. A game at 2 or 3 AM is listed under the same night as the game before it.</span></div>`;let day=null;const nxt=D.sched.find(x=>x.comp&&x.A>now);
  const tk=TK(now);D.sched.forEach(x=>{const k=SD(x);if(k!==day){day=k;h+=`<div class="mc-day${k===tk?' today':''}">${fD(PKT(k,12))}${k===tk?' · Today':k===tk+1?' · Tomorrow':''}</div>`}
   const R=game0=>0,rs=RES(x),done=x.B<=now||!!rs,live=x.A<=now&&now<x.B&&x.comp&&!rs,game=!!x.comp;
   h+=`<div class="mc-row${game?'':' bu'}${done?' done':''}${live?' now':''}"><div class="mc-when"><b>${x.timed?e3(x.st):game?'All day':''}</b><small>${x.en?'to '+e3(x.en):''}</small></div><div class="mc-what"><b>${e3(x.ev)}</b><small>${e3(x.v)}</small>${rs?`<em class="mc-won">${e3(WIN(rs))}</em>`:''}</div><div class="mc-st">${live?'<em class="on">On now</em>':x===nxt?'<em>Next</em>':done&&game?'<em class="d">Done</em>':''}</div></div>`})}
 else if(MC.view==='res'){h+=D.results.length?D.results.slice().reverse().map(resRow).join(''):`<div class="mc-empty">No results yet. Scores appear here as soon as each match ends.</div>`}
 else{h+=`<div class="mc-houses">${HSN.map(x=>`<button data-h="${x}" class="${x===MC.h?'on':''}" style="--hc:${HSC[x][0]};--hk:${HSC[x][1]}">${x}</button>`).join('')}</div>`;
  const mine=D.lineups.filter(x=>x.h===MC.h);const by={};mine.forEach(x=>{(by[x.comp]=by[x.comp]||{fin:false,g:{}});(by[x.comp].g[x.g]=by[x.comp].g[x.g]||[]).push(x);if(x.fin)by[x.comp].fin=true});
  const ORD=['Cricket','Football','Tug of War','Escalation Desk','Badminton',"Women's Badminton","Men's Badminton",'Table Tennis',"Women's Table Tennis","Men's Table Tennis",'Chess','Carrom','Snakes & Ladders'];const oi=k=>{const i=ORD.indexOf(k);return i<0?99:i};const tr=x=>/captain/i.test(x.t)?0:/colour/i.test(x.t)?1:2;Object.values(by).forEach(o=>Object.values(o.g).forEach(a=>a.sort((p,q)=>tr(p)-tr(q))));const ks=Object.keys(by).sort((a,b)=>oi(a)-oi(b));h+=ks.length?`<div class="mc-lus">${ks.map(k=>`<div class="mc-card mc-lu"><div class="mc-luh"><b>${e3(k)}</b><em class="${by[k].fin?'f':''}">${k==='House squad'?by[k].g.Main.length+' members':by[k].fin?'Final line-up':'Draft'}</em></div>${['Main','Substitutes','Reserves'].filter(g=>by[k].g[g]).map(g=>`<div class="mc-g"><small>${g}</small><div>${by[k].g[g].map(x=>`<span class="${x.t?'tg':''}">${e3(x.n)}${x.t?`<i>${e3(x.t)}</i>`:''}</span>`).join('')}</div></div>`).join('')}</div>`).join('')}</div>`
   :`<div class="mc-empty">No line-ups for ${MC.h} House yet. They show here as soon as the House submits them.</div>`}
 mcB.innerHTML=h;
 if(MC.view==='sched'&&!MC.jumped&&D.sched.length){MC.jumped=1;const t=mcB.querySelector('.mc-day.today')||(mcB.querySelector('.mc-row em:not(.d)')||{}).closest?.('.mc-row');if(t){let p=t;if(!t.classList.contains('mc-day')){p=t.previousElementSibling;while(p&&!p.classList.contains('mc-day'))p=p.previousElementSibling;p=p||t}requestAnimationFrame(()=>{mcB.scrollTop=p.offsetTop-mcB.offsetTop-8})}}}
function resRow(r){const A=parseFloat(r.sa),Bv=parseFloat(r.sb);const wa=A>Bv,wb=Bv>A;return `<div class="mc-card mc-res"><div class="mc-comp">${e3(r.comp)}${r.round?' · '+e3(r.round):''}</div><div class="mc-sb sm"><div class="${wa?'w':''}">${chip(r.a)}</div><b class="${wa?'w':''}">${e3(r.sa)}</b><span>–</span><b class="${wb?'w':''}">${e3(r.sb)}</b><div class="${wb?'w':''}">${chip(r.b)}</div></div>${r.note?`<div class="mc-meta">${e3(r.note)}</div>`:''}</div>`}
let mcTimer=0;
function openMC(v){if(v)MC.view=v;MC.jumped=0;document.body.classList.add('mc-open');mcEl.setAttribute('aria-hidden','false');mcRender();mcPull();clearInterval(mcTimer);mcTimer=setInterval(mcPull,30000);setTimeout(()=>{const b=mcEl.querySelector('.mc-seg .on');b&&b.focus({preventScroll:true})},50)}
function closeMC(){document.body.classList.remove('mc-open');mcEl.setAttribute('aria-hidden','true');clearInterval(mcTimer)}
document.addEventListener('click',e=>{const o=e.target.closest('[data-mc]');if(o){e.preventDefault();if(typeof map!=='undefined')map.classList.remove('on');openMC(o.dataset.mc);return}
 const v=e.target.closest('#mc [data-mv]');if(v){MC.view=v.dataset.mv;MC.jumped=0;mcB.scrollTop=0;mcRender();return}
 const hb=e.target.closest('#mc [data-h]');if(hb){MC.h=hb.dataset.h;mcRender()}});
document.getElementById('mcBack').addEventListener('click',closeMC);
mcEl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const t=e.target.closest('.mc-seg [data-mv]');if(!t)return;const all=[...mcEl.querySelectorAll('.mc-seg [data-mv]')];const i=(all.indexOf(t)+(e.key==='ArrowRight'?1:-1)+all.length)%all.length;all[i].click();all[i].focus()}});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMC()});
mcPull();setInterval(()=>{if(!document.body.classList.contains('mc-open'))mcPull()},90000);

/* ---------- bottom bar: back / next / jump dots ---------- */
const navEl=document.getElementById('nav'),navT=document.getElementById('navT'),navN=document.getElementById('navN'),navD=document.getElementById('navD');
navD.innerHTML=NAVT.map((t,i)=>`<button data-go="${i}" aria-label="${e3(t)}" title="${e3(t)}"></button>`).join('');
const navDots=[...navD.children];
document.getElementById('navP').addEventListener('click',()=>window.__step&&window.__step(-1));
document.getElementById('navX').addEventListener('click',()=>window.__step&&window.__step(1));
const _onStop=window.__onStop;window.__onStop=k=>{_onStop(k);navT.textContent=NAVT[k];navN.textContent=String(k+1).padStart(2,'0')+' / '+NAVT.length;navDots.forEach((d,i)=>{d.classList.toggle('on',i===k);d.classList.toggle('past',i<k)});
 document.getElementById('navP').disabled=k===0;document.getElementById('navX').disabled=k===NAVT.length-1;document.getElementById('navX').querySelector('span').textContent=k===NAVT.length-1?'Done':'Next'};
window.__onStop(0);
