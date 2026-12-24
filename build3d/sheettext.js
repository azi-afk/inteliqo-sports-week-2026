/* ---------- text and dates from the sheet ----------
   Tab "Website Text": Section | Text on the site now | Change it to.
   A filled third column replaces that text everywhere it appears; blank leaves it alone. */
(()=>{
const norm=s=>String(s||'').replace(/\s+/g,' ').trim();
let map=new Map();const done=new Set();
function fix(n){const p=n.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;
 if(n.__o===undefined||n.nodeValue!==n.__set){n.__o=n.nodeValue}
 const k=norm(n.__o),v=k&&map.get(k);
 const out=v?n.__o.match(/^\s*/)[0]+v+n.__o.match(/\s*$/)[0]:n.__o;
 n.__set=out;if(n.nodeValue!==out)n.nodeValue=out}
function walk(root){if(root.nodeType===3)return fix(root);if(root.nodeType!==1)return;const w=document.createTreeWalker(root,4);let n;while((n=w.nextNode()))fix(n)}
new MutationObserver(ms=>{if(map.size||done.size)ms.forEach(m=>m.addedNodes.forEach(walk))}).observe(document.body,{childList:true,subtree:true});
function csv(t){const R=[];let r=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c=='"'){if(t[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else if(c=='"')q=true;else if(c==','){r.push(f);f=''}else if(c=='\n'){r.push(f);R.push(r);r=[];f=''}else if(c!='\r')f+=c}if(f!==''||r.length){r.push(f);R.push(r)}return R}
async function pull(){try{const r=await fetch('https://docs.google.com/spreadsheets/d/1E0m5k_f8dr9jpLUuSkcu6VGFYvVk5hTbJzj24YTpQ14/gviz/tq?tqx=out:csv&headers=1&sheet=Website%20Text&t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
 const T=csv(await r.text());if(norm((T[0]||[])[1]).toLowerCase()!=='text on the site now')return;
 const next=new Map();T.slice(1).forEach(x=>{const a=norm(x[1]),b=norm(x[2]);if(a&&b&&a!==b)next.set(a,b)});
 map=next;if(map.size)done.add(1);if(done.size)walk(document.body)}catch(e){}}
pull();setInterval(pull,60000);

/* "Mark the dates" board, rebuilt from the Schedule tab */
let last='';
window.__dates=sc=>{const el=document.querySelector('#b-cal .days');if(!el)return;
 const days=new Map();sc.forEach(r=>{const [d,ev,comp,st,en,venue,type]=r;if(!comp&&type!=='Finale')return;
  const m=ev.match(/(\d{1,2}) night shift$/i);const day=m?+m[1]:+d;
  const o=days.get(day)||{n:[],v:[],st:'',en:''};days.set(day,o);
  const name=comp||ev.replace(/,.*$/,'');if(!o.n.includes(name))o.n.push(name);
  if(venue&&!o.v.includes(venue))o.v.push(venue);if(!o.st)o.st=st;if(en)o.en=en});
 if(!days.size)return;
 const h=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const out=[...days].sort((a,b)=>a[0]-b[0]).map(([d,o])=>`<div><b>${d}<small>${new Date(Date.UTC(2026,11,d)).toLocaleDateString('en-GB',{weekday:'short',timeZone:'UTC'})}</small></b><span>${h(o.n.join(' · '))}</span><em>${h([o.st?(o.en?o.st+'–'+o.en:'from '+o.st):'',o.v.join(' / ')].filter(Boolean).join(' · '))}</em></div>`).join('');
 if(out!==last){last=out;el.innerHTML=out}};
})();
