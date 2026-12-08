import re,random,sys
src,css,out=sys.argv[1],sys.argv[2],sys.argv[3]
p=open(src).read(); css=open(css).read()
random.seed(7)
# --- scene svg (purple night stadium, perspective track) ---
W,H,VX,HZ=1600,900,800,560
g=[]
g.append('<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d0116"/><stop offset=".62" stop-color="#2a0844"/><stop offset="1" stop-color="#1d0430"/></linearGradient>'
 '<radialGradient id="glow"><stop offset="0" stop-color="#fff6d6" stop-opacity=".95"/><stop offset=".25" stop-color="#f2c230" stop-opacity=".35"/><stop offset="1" stop-color="#9b6be0" stop-opacity="0"/></radialGradient>'
 '<linearGradient id="trk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a1470"/><stop offset="1" stop-color="#7a3bb8"/></linearGradient>'
 '<linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#14021f" stop-opacity="0"/><stop offset="1" stop-color="#14021f" stop-opacity=".85"/></linearGradient></defs>')
g.append(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')
for i in range(70):
  x,y,r=random.uniform(0,W),random.uniform(0,380),random.choice([.8,1,1.3])
  cls=' class="twinkle"' if i%5==0 else ''
  g.append(f'<circle{cls} cx="{x:.0f}" cy="{y:.0f}" r="{r}" fill="#fff" opacity="{random.uniform(.25,.8):.2f}" style="animation-delay:-{random.uniform(0,3):.1f}s"/>')
# skyline left & right
for side in (0,1):
  x=0 if side==0 else 1030
  while (side==0 and x<560) or (side==1 and x<W):
    w=random.randint(50,110);h=random.randint(120,300);y=HZ-h
    g.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h+10}" fill="#160226"/>')
    for wy in range(y+14,HZ-12,18):
      for wx in range(x+8,x+w-10,14):
        if random.random()<.32: g.append(f'<rect x="{wx}" y="{wy}" width="6" height="8" fill="#f0d77a" opacity="{random.uniform(.35,.85):.2f}"/>')
    x+=w+random.randint(4,16)
# floodlights
for fx in (300,1300):
  g.append(f'<rect x="{fx-3}" y="170" width="6" height="{HZ-170}" fill="#2e0848"/><rect x="{fx-46}" y="150" width="92" height="30" rx="3" fill="#3b0f5c"/>')
  for k in range(4): g.append(f'<rect x="{fx-40+k*22}" y="155" width="16" height="20" rx="2" fill="#fff6d6"/>')
  g.append(f'<circle cx="{fx}" cy="165" r="190" fill="url(#glow)"/>')
# stands right
g.append(f'<path d="M1060 {HZ} L1600 {HZ+40} L1600 {HZ-60} L1100 {HZ-40}Z" fill="#26073d"/>')
cols=['#f7f5f0','#141414','#9b6be0','#f2c230']
for i in range(160):
  t=random.random(); x=1100+t*500; yb=HZ-40+t*(-20); y=yb+random.uniform(4,70+t*30)
  g.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="3" fill="{random.choice(cols)}" opacity=".8"/>')
# trees left
for i in range(14):
  x=random.randint(-20,620);s=random.randint(40,80)
  g.append(f'<path d="M{x} {HZ+8} l{s/2:.0f} -{s*1.6:.0f} l{s/2:.0f} {s*1.6:.0f}z" fill="#21063a"/>')
# ground
g.append(f'<rect y="{HZ}" width="{W}" height="{H-HZ}" fill="#1a0329"/>')
# track: lanes converge at (VX, HZ-40)
BL,BR=-150,1650; TL,TR=700,900
g.append(f'<path d="M{BL} {H} L{TL} {HZ} L{TR} {HZ} L{BR} {H}Z" fill="url(#trk)"/>')
n=6
for i in range(n+1):
  bx=BL+(BR-BL)*i/n; tx=TL+(TR-TL)*i/n
  g.append(f'<line x1="{bx:.0f}" y1="{H}" x2="{tx:.0f}" y2="{HZ}" stroke="#f7f5f0" stroke-opacity=".75" stroke-width="2.5"/>')
bx=BL+(BR-BL)*.5;tx=TL+(TR-TL)*.5
g.append(f'<line class="lane" x1="{bx:.0f}" y1="{H}" x2="{tx:.0f}" y2="{HZ}" stroke="#f2c230" stroke-width="5"/>')
# start gantry
g.append(f'<rect x="{TL-30}" y="{HZ-70}" width="6" height="70" fill="#4a2266"/><rect x="{TR+24}" y="{HZ-70}" width="6" height="70" fill="#4a2266"/>'
 f'<rect x="{TL-34}" y="{HZ-96}" width="{TR-TL+68}" height="30" rx="2" fill="#2e0848" stroke="#f2c230" stroke-width="2"/>'
 f'<text x="{VX}" y="{HZ-74}" text-anchor="middle" font-family="Archivo" font-weight="900" font-size="22" letter-spacing="6" fill="#f2c230">START</text>')
g.append(f'<rect width="{W}" height="{H}" fill="url(#fade)"/>')
scene=f'<svg class="scene" viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">'+''.join(g)+'</svg>'

# --- hero ---
hs=p.find('<header class="hero">'); he=p.find('</header>',hs)+len('</header>')
hero=p[hs:he]
brand=re.search(r'<img class="brand"[^>]*>',hero).group(0)
h1=re.search(r'<h1>.*?</h1>',hero,re.S).group(0)
sub=re.search(r'<div class="sub">.*?</div>',hero,re.S).group(0)
para=re.search(r'<p>(.*?)</p>',hero,re.S).group(1)
houses=re.search(r'<div class="houses">.*?</div></div>',hero,re.S).group(0)
newhero=f'''<header class="hero">
 {scene}
 <div class="beam l"></div><div class="beam r"></div>
 <div class="wrap">
  <div class="bib">
   <div class="bib-top"><b>Inteliqo Sports Week</b><small>Official participant · 8 to 26 Dec 2026</small></div>
   <div class="bib-body">
    <div class="bib-tag">House<b>×4</b></div>
    {brand}
    <div class="bib-tag">Stage<b>1·2</b></div>
   </div>
   {h1}
   {sub}
   <div class="bib-foot">{houses}</div>
   <i class="pin-b l"></i><i class="pin-b r"></i>
  </div>
  <p class="hero-copy">{para}</p>
  <div class="cdbox" id="cdbox"></div>
 </div>
 <a class="scroll-cue" href="#stages">Enter the course<i></i></a>
</header>'''
p=p[:hs]+newhero+p[he:]
# --- css + fonts ---
cs=p.find('<style>');ce=p.find('</style>')
p=p[:cs+7]+'\n'+css+p[ce:]
p=re.sub(r'<link href="https://fonts.googleapis.com/css2[^"]*" rel="stylesheet">',
 '<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">',p)
p=p.replace('font-family="Anton"','font-family="Archivo" font-weight="900"').replace("font-family:Anton;","font-family:Archivo;font-weight:900;")
# teal -> gold in inline markup/JS
p=p.replace('rgba(62,224,197,','rgba(242,194,48,').replace('#3ee0c5','#f2c230').replace('#08281f','#1d0430')
open(out,'w').write(p)
print('ok',len(p),'Anton left:',p.count('Anton'))
