import * as THREE from 'three';
import {CSS3DRenderer,CSS3DObject} from 'three/addons/renderers/CSS3DRenderer.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const V3=THREE.Vector3, clamp=(x,a,b)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=s=>document.querySelector(s);
const C={purple:0x2e0848,deep:0x1d0430,night:0x14021f,gold:0xf2c230,chalk:0xf7f5f0,pink:0xff4d6d,lilac:0x9b6be0,black:0x161616,track:0x6a2aa6};
const HOUSES=[0xf7f5f0,0x1a1a1a,0x9b6be0,0xf2c230];
const SKIN=[0xf1c9a5,0xd9a47a,0xb07a52,0x8a5a3a,0x6b4329];

/* ---------------- stops along the course ---------------- */
const STAGES=['Start','Win your House first','The calendar','Venues','The competitions','Escalation Desk','House Cup','Finish'];
const STOPS=[
 {k:'start',st:0,t:.008},
 {k:'board',st:1,t:.075,b:'b-how',side:1},
 {k:'board',st:2,t:.14,b:'b-cal',side:-1},
 {k:'board',st:3,t:.205,b:'b-ven',side:1},
 {k:'board',st:4,t:.27,b:'b-comp',side:-1},
 {k:'sport',st:4,t:.325,s:'football',side:1},
 {k:'sport',st:4,t:.375,s:'cricket',side:-1},
 {k:'sport',st:4,t:.425,s:'badminton',side:1},
 {k:'sport',st:4,t:.475,s:'tt',side:-1},
 {k:'sport',st:4,t:.525,s:'chess',side:1},
 {k:'sport',st:4,t:.575,s:'carrom',side:-1},
 {k:'sport',st:4,t:.625,s:'snakes',side:1},
 {k:'sport',st:4,t:.675,s:'tug',side:-1},
 {k:'sport',st:5,t:.735,s:'desk',side:1},
 {k:'sport',st:6,t:.80,s:'cup',side:-1},
 {k:'board',st:6,t:.845,b:'b-std',side:1},
 {k:'board',st:7,t:.89,b:'b-fin',side:1}
];
const GANTRIES=[[.03,'START'],[.06,'WIN YOUR HOUSE FIRST'],[.125,'MARK THE DATES'],[.19,'SHOW UP'],[.255,'GAME ON'],[.715,'ESCALATION DESK'],[.78,'HOUSE CUP'],[.872,'FINISH']];
const FINISH_T=.872;
const SIGNS=['HYDRATE','GO PURPLE','GOLD RUSH','WHITE OUT','BLACK OPS','CHEER LOUDER','NO WALKING','WOMEN WELCOME','FOR THE HOUSE','NEARLY THERE'];

/* ---------------- sport info for the side panel ---------------- */
const SC=[[16,"Women's Table Tennis",'tt','12 AM','Smoke Area'],[17,'Chess','chess','12–3 AM','Smoke Area'],[17,'Snakes & Ladders','snakes','3–4 AM','Smoke Area'],[19,"Women's Badminton",'badminton','12:30–2 PM','Common Grounds'],[19,'Football league','football','1–5 PM','Common Grounds'],[20,'Cricket league','cricket','12–5 PM','Common Grounds'],[20,"Men's Badminton league",'badminton','1–4 PM','Common Grounds'],[23,"Men's Table Tennis",'tt','12–3 AM','Smoke Area'],[23,'Carrom','carrom','2–4 AM','Gaming Area'],[25,'Escalation Desk','desk','from 12 AM','Gaming Area'],[26,'Cricket final','cricket','12–2:30 PM','Common Grounds'],[26,'Tug of War final','tug','12–2:30 PM','Common Grounds'],[26,'Football final','football','2:30–3 PM','Common Grounds'],[26,"Men's Badminton final",'badminton','3:30–4 PM','Common Grounds'],[26,'Closing ceremony & House Cup','cup','4–5 PM','Common Grounds']];
const DOW=d=>['Sun','Mon','Tue','Wed','Thu','Fri','Sat'][(d+1)%7];
const SP={
 football:{n:'Football',tag:'7-a-side futsal',f:'Every House plays the other three once: 6 matches of 20 minutes. The top two on points meet in the final.',x:[['Per House','Main 7–8, plus substitutes']],open:'events'},
 cricket:{n:'Cricket',tag:'Wall-and-side court cricket',f:'Every House plays the other three once, 6 overs a side. The top two play an 8-over final.',x:[['Per House','Main 7–8, plus substitutes']],open:'events'},
 badminton:{n:'Badminton',tag:"Doubles · women's and men's",f:'One pair per House in each division. Every pair plays the other three once, then the top two meet in the final.',x:[['Per House',"1 women's pair + 1 men's pair"]],open:'events'},
 tt:{n:'Table Tennis',tag:"Doubles · women's and men's",f:'League and final on the same night. Every pair plays the other three once, and the top two meet in the final.',x:[['Per House',"1 women's pair + 1 men's pair"]],open:'events'},
 chess:{n:'Chess',tag:'One player per House',f:'Six league games at 10 minutes each. The top two play the final at 10 minutes + 5 seconds a move.',x:[['Per House','1 player']],open:'events'},
 carrom:{n:'Carrom',tag:'Doubles · one pair per House',f:'Every pair plays the other three once, and the top two meet in the final, all on the same night.',x:[['Per House','1 pair']],open:'events'},
 snakes:{n:'Snakes & Ladders',tag:'Human-size · giant board',f:'You are the game piece. A giant board on the floor and a huge pillow dice. First to the finish wins.',x:[['Per House','1 human game piece']],open:'events'},
 tug:{n:'Tug of War',tag:'House against House · new',f:'Every House pulls against the other three once. The top two meet in a best-of-3 final pull on Finale Saturday.',x:[['Per House','Team size to confirm']],open:'events'},
 desk:{n:'Escalation Desk',tag:'Speaking · Pitching · Words · new',f:'Prompt Speaking, Pitch Deck Roulette and Speed Scrabble. Ranking points from all three segments add up.',x:[['Per House','Team of 3']],open:'desk'},
 cup:{n:'House Cup',tag:'Closing ceremony · Sat 26 Dec',f:'2 points for a win, 1 for runner-up, plus active participation, support and creativity. Women\'s participation counts in the judging.',x:[['Prizes','Trophies · certificates · PKR 10,000 × 2 Man of the Tournament']],open:'cup'}
};
const WHERE={football:'Common Grounds',cricket:'Common Grounds',badminton:'Common Grounds',tt:'Smoke Area',chess:'Smoke Area',carrom:'Gaming Area',snakes:'Smoke Area',tug:'Common Grounds',desk:'Gaming Area',cup:'Common Grounds'};

/* ---------------- renderer ---------------- */
const narrow=()=>innerWidth<760;
let renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'})}catch(e){document.body.classList.add('no3d');window.__open3dFail&&window.__open3dFail();throw e}
renderer.setPixelRatio(Math.min(devicePixelRatio,narrow()?1.5:1.75));
renderer.setSize(innerWidth,innerHeight);
$('#gl').appendChild(renderer.domElement);
const css=new CSS3DRenderer();css.setSize(innerWidth,innerHeight);css.domElement.style.pointerEvents='none';$('#css3d').appendChild(css.domElement);
const scene=new THREE.Scene();
scene.background=new THREE.Color(C.night);
scene.fog=new THREE.FogExp2(0x2a0b47,.0042);
const cam=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,3000);
scene.add(new THREE.HemisphereLight(0x9a7ad8,0x1a0730,1.15));
const moon=new THREE.DirectionalLight(0xd9ccff,.9);moon.position.set(-200,300,-100);scene.add(moon);

/* ---------------- helpers ---------------- */
const lam=(c,o={})=>new THREE.MeshLambertMaterial({color:c,flatShading:true,...o});
const basic=(c,o={})=>new THREE.MeshBasicMaterial({color:c,...o});
const mats={};const M=c=>mats[c]||(mats[c]=lam(c));
function tex(w,h,draw,rep){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const x=cv.getContext('2d');draw(x,w,h);const t=new THREE.CanvasTexture(cv);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping}t.userData.cv=cv;t.userData.x=x;return t}
const FONT='Archivo, "Arial Narrow", sans-serif';
function textTex(text,o={}){const w=o.w||1024,h=o.h||192;return tex(w,h,(x)=>{
 x.fillStyle=o.bg||'#2e0848';x.fillRect(0,0,w,h);
 if(o.border!==false){x.fillStyle=o.bc||'#f2c230';x.fillRect(0,0,w,o.bw||8);x.fillRect(0,h-(o.bw||8),w,o.bw||8)}
 let size=o.size||h*.62;if('fontStretch' in x)x.fontStretch='condensed';
 x.font=`900 ${size}px ${FONT}`;const pad=o.chev?h*.9:h*.3;let mw=w-pad*2;let tw=x.measureText(text).width;if(tw>mw){size*=mw/tw;x.font=`900 ${size}px ${FONT}`}
 x.fillStyle=o.fg||'#f2c230';x.textAlign='center';x.textBaseline='middle';x.fillText(text,w/2,h/2+size*.04);
 if(o.sub){x.font=`600 ${h*.13}px "JetBrains Mono", monospace`;x.fillStyle=o.subc||'#d6c9e3';x.fillText(o.sub,w/2,h*.84)}
 if(o.chev){x.fillStyle=o.fg||'#f2c230';for(const s of[1,-1]){const cx=s>0?h*.45:w-h*.45;for(let i=0;i<2;i++){x.beginPath();const ox=cx+(i*h*.18-h*.09)*(s>0?1:-1)*-1;x.moveTo(ox+s*h*.08,h*.32);x.lineTo(ox-s*h*.08,h/2);x.lineTo(ox+s*h*.08,h*.68);x.lineWidth=h*.06;x.strokeStyle=x.fillStyle;x.stroke()}}}
})}
const glowTex=tex(128,128,(x,w,h)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,248,220,1)');g.addColorStop(.2,'rgba(255,230,160,.55)');g.addColorStop(.5,'rgba(242,194,48,.14)');g.addColorStop(1,'rgba(155,107,224,0)');x.fillStyle=g;x.fillRect(0,0,w,h)});
const glow=(s,c=0xffffff,o=1)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex,color:c,blending:THREE.AdditiveBlending,depthWrite:false,transparent:true,opacity:o}));sp.scale.set(s,s,1);return sp};
const smat={};const SM=c=>smat[c]||(smat[c]=new THREE.MeshLambertMaterial({color:c}));
const HAIR=[0x1a1110,0x2b1a12,0x3a2414,0x0e0e0e,0x4a2e1a];
const PG={leg:new THREE.CapsuleGeometry(.1,.5,4,10),torso:new THREE.CapsuleGeometry(.22,.36,4,14),arm:new THREE.CapsuleGeometry(.072,.44,4,8),head:new THREE.SphereGeometry(.2,22,16),hair:new THREE.SphereGeometry(.212,22,12,0,Math.PI*2,0,Math.PI*.5),hand:new THREE.SphereGeometry(.075,10,8),shoe:new THREE.BoxGeometry(.16,.1,.3),shorts:new THREE.CylinderGeometry(.24,.26,.26,16),neck:new THREE.CylinderGeometry(.075,.085,.14,10)};
const peeps=[];
const VC=new THREE.MeshLambertMaterial({vertexColors:true});const gcache={};const _mm=new THREE.Matrix4();
function vcol(geo,hex,m){const g=geo.clone();if(m)g.applyMatrix4(m);const c=new THREE.Color(hex),n=g.attributes.position.count,a=new Float32Array(n*3);for(let q=0;q<n;q++){a[q*3]=c.r;a[q*3+1]=c.g;a[q*3+2]=c.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g}
const T=(x,y,z)=>new THREE.Matrix4().makeTranslation(x,y,z);
function pgeo(key,make){return gcache[key]||(gcache[key]=make())}
function person(color,skin){const g=new THREE.Group();const sk=skin??SKIN[(Math.random()*SKIN.length)|0];const hr=HAIR[(Math.random()*HAIR.length)|0];const dk=color===0x1a1a1a?0x3b1660:0x1d0430;
 const legG=pgeo('l'+sk,()=>mergeGeometries([vcol(PG.leg,sk,T(0,-.38,0)),vcol(PG.shoe,0xf7f5f0,T(0,-.76,.05))]));
 const armG=pgeo('a'+color+'_'+sk,()=>mergeGeometries([vcol(PG.arm,color,T(0,-.29,0)),vcol(PG.hand,sk,T(0,-.6,0))]));
 const bodyG=pgeo('b'+color+'_'+sk+'_'+hr,()=>mergeGeometries([vcol(PG.shorts,dk,T(0,.88,0)),vcol(PG.torso,color,T(0,1.24,0).multiply(new THREE.Matrix4().makeScale(1.12,1,.78))),vcol(PG.neck,sk,T(0,1.66,0)),vcol(PG.head,sk,T(0,1.84,0)),vcol(PG.hair,hr,T(0,1.85,-.015).multiply(new THREE.Matrix4().makeRotationX(-.25)))]));
 const legs=[],arms=[];const body=new THREE.Mesh(bodyG,VC);g.add(body);
 for(const s of[-1,1]){const hip=new THREE.Group();hip.position.set(s*.12,.82,0);hip.add(new THREE.Mesh(legG,VC));g.add(hip);legs.push(hip)}
 for(const s of[-1,1]){const sh=new THREE.Group();sh.position.set(s*.3,1.5,0);sh.rotation.z=s*.12;sh.add(new THREE.Mesh(armG,VC));g.add(sh);arms.push(sh)}
 g.userData={arms,legs,ph:Math.random()*6.28,body};peeps.push(g);return g}
function animPeeps(t,camP){for(const p of peeps){const u=p.userData;if(!u.wp){p.updateWorldMatrix(true,false);u.wp=new V3().setFromMatrixPosition(p.matrixWorld)}const d2=u.wp.distanceToSquared(camP);const vis=d2<48400;if(p.visible!==vis)p.visible=vis;if(RM||d2>16000)continue;const ph=u.ph;
 if(u.pose==='run'){const k=Math.sin(t*9+ph);u.legs[0].rotation.x=k*.65;u.legs[1].rotation.x=-k*.65;u.arms[0].rotation.x=-k*.7;u.arms[1].rotation.x=k*.7}
 else if(u.pose==='cheer'){u.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.z=s*(2.55+Math.sin(t*7+ph+i)*.25);a.rotation.x=0})}
 else if(u.pose==='pull'){u.arms.forEach(a=>{a.rotation.x=-1.35+Math.sin(t*4+ph)*.06;a.rotation.z=0});u.legs[0].rotation.x=.35;u.legs[1].rotation.x=-.25}
 else{u.arms.forEach((a,i)=>{const s=i?1:-1;a.rotation.x=Math.sin(t*1.6+ph+i*.6)*.09;a.rotation.z=s*(.12+Math.sin(t*1.1+ph)*.03)})}}}
function box(w,h,d,c){return new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof c==='number'?M(c):c)}
function cyl(r1,r2,h,c,seg=8){return new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,seg),typeof c==='number'?M(c):c)}
function plane(w,h,map,o={}){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshLambertMaterial({map,transparent:!!o.transparent,side:o.double?THREE.DoubleSide:THREE.FrontSide,...(o.mat||{})}));return m}
function groundPlane(w,h,map){const m=plane(w,h,map);m.rotation.x=-Math.PI/2;m.position.y=.04;return m}

/* ---------------- course curve ---------------- */
const pts=[];for(let i=0;i<=22;i++){const z=-i*140;const x=i<2?0:150*Math.sin((i-1)*.5)+45*Math.sin(i*1.3);pts.push(new V3(x,0,z))}
const curve=new THREE.CatmullRomCurve3(pts,false,'centripetal');
const L=curve.getLength();
const HW=7.2, CAMOFF=-1.2, GOLDOFF=1.2;
const P=t=>curve.getPointAt(clamp(t,0,1));
const TG=t=>curve.getTangentAt(clamp(t,0,1));
const RT=t=>{const a=TG(t);return new V3(-a.z,0,a.x).normalize()};
const at=(t,off,y=0)=>P(t).add(RT(t).multiplyScalar(off)).setY(y);
const dT=u=>u/L;

function ribbon(a,b,y,mat,n=1400,vScale=1){const pos=[],uv=[],idx=[];for(let i=0;i<=n;i++){const t=i/n,p=P(t),r=RT(t);const A=p.clone().addScaledVector(r,a),B=p.clone().addScaledVector(r,b);pos.push(A.x,y,A.z,B.x,y,B.z);const v=t*L/vScale;uv.push(0,v,1,v);if(i<n){const k=i*2;idx.push(k,k+1,k+2,k+1,k+3,k+2)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();const m=new THREE.Mesh(g,mat);scene.add(m);return m}

/* ground */
const ground=new THREE.Mesh(new THREE.PlaneGeometry(6000,6000),lam(0x1f0a33));ground.rotation.x=-Math.PI/2;ground.position.set(0,-.02,-1500);scene.add(ground);
/* infield grass bands */
ribbon(-HW-30,-HW-1.4,.0,lam(0x22213a));ribbon(HW+1.4,HW+30,.0,lam(0x22213a));
/* track with lane lines */
const trackTex=tex(1024,8,(x,w,h)=>{x.fillStyle='#6a2aa6';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.92)';for(let k=0;k<=6;k++){const X=k/6*(w-8)+4;x.fillRect(X-(k%6?2.5:5),0,(k%6?5:10),h)}});
ribbon(-HW,HW,.01,new THREE.MeshLambertMaterial({map:trackTex}));
ribbon(-HW-1.4,-HW,.015,lam(0xe9e4f2));ribbon(HW,HW+1.4,.015,lam(0x3b1660));
ribbon(GOLDOFF-.1,GOLDOFF+.1,.03,basic(C.gold));
ribbon(GOLDOFF-.7,GOLDOFF+.7,.025,basic(C.gold,{transparent:true,opacity:.12,blending:THREE.AdditiveBlending,depthWrite:false}));
/* start + finish lines */
function lineAcross(t,c1,c2){const tt=tex(256,32,(x,w,h)=>{for(let i=0;i<16;i++)for(let j=0;j<2;j++){x.fillStyle=(i+j)%2?c1:c2;x.fillRect(i*16,j*16,16,16)}});const m=groundPlane(HW*2,1.4,tt);m.position.copy(at(t,0,.05));m.rotation.z=Math.atan2(TG(t).x,TG(t).z);scene.add(m)}
lineAcross(.03,'#ffffff','#1d0430');lineAcross(FINISH_T,'#ffffff','#1d0430');

/* stars + moon */
{const n=1600,g=new THREE.BufferGeometry(),a=new Float32Array(n*3);for(let i=0;i<n;i++){const th=Math.random()*Math.PI*2,ph=Math.random()*Math.PI*.45,r=1500;a[i*3]=r*Math.sin(ph)*Math.cos(th);a[i*3+1]=r*Math.cos(ph)*.9+40;a[i*3+2]=r*Math.sin(ph)*Math.sin(th)-1500}
 g.setAttribute('position',new THREE.BufferAttribute(a,3));scene.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:2.2,sizeAttenuation:false,fog:false,transparent:true,opacity:.85})))}
const moonM=new THREE.Mesh(new THREE.SphereGeometry(30,24,16),basic(0xfff3d6,{fog:false}));moonM.position.set(-420,520,-1700);scene.add(moonM);const mg=glow(260,0xd8c8ff,.55);mg.material.fog=false;mg.position.copy(moonM.position);scene.add(mg);

/* sky dome, far hills, drifting lights */
const sky=new THREE.Mesh(new THREE.SphereGeometry(2400,40,20),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 vertexShader:'varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec3 vP;void main(){float h=vP.y;vec3 hor=vec3(.165,.043,.278);vec3 zen=vec3(.03,.004,.06);vec3 c=mix(hor,zen,smoothstep(0.,.5,h));c+=vec3(.36,.1,.42)*exp(-max(h,0.)*6.)*.5;c+=vec3(.7,.38,.3)*exp(-abs(h-.01)*38.)*.22;float a=atan(vP.x,vP.z);c+=vec3(.18,.06,.3)*exp(-max(h,0.)*3.)*(.5+.5*sin(a*3.+1.))*.18;if(h<0.)c=hor;gl_FragColor=vec4(c,1.);}'}));
sky.renderOrder=-10;sky.frustumCulled=false;scene.add(sky);
const hills=new THREE.Group();scene.add(hills);
[[2050,420,0x23093b,1.3,7],[1780,300,0x16052a,2.2,3]].forEach(([R,H,col,amp,seed])=>{const t=tex(2048,256,(x,w,h)=>{x.clearRect(0,0,w,h);x.fillStyle='#fff';x.beginPath();x.moveTo(0,h);let y=h*.55;for(let i=0;i<=w;i+=8){const k=i/w*Math.PI*2;y=h*(.62-.22*amp*.5*(Math.sin(k*3+seed)*.5+Math.sin(k*7+seed*2)*.3+Math.sin(k*17+seed)*.12+Math.sin(k*41)*.05));x.lineTo(i,y)}x.lineTo(w,h);x.closePath();x.fill()});t.wrapS=THREE.RepeatWrapping;t.repeat.x=2;
 const m=new THREE.Mesh(new THREE.CylinderGeometry(R,R,H,96,1,true),new THREE.MeshBasicMaterial({color:col,alphaMap:t,transparent:true,alphaTest:.5,side:THREE.BackSide,fog:false,depthWrite:false}));m.position.y=H/2-40;m.renderOrder=-9;hills.add(m)});
const FFN=narrow()?150:300;const ffMat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uC:{value:new V3()},uPR:{value:1}},
 vertexShader:'uniform float uT;uniform vec3 uC;uniform float uPR;attribute float ph;varying float vA;void main(){vec3 p=position;p.x+=sin(uT*.35+ph)*2.5;p.y+=sin(uT*.6+ph*1.7)*.9;p.z+=cos(uT*.28+ph)*2.5;vec3 w=vec3(mod(p.x-uC.x,110.)-55.+uC.x,p.y,mod(p.z-uC.z,110.)-55.+uC.z);vec4 mv=viewMatrix*vec4(w,1.);gl_Position=projectionMatrix*mv;float d=-mv.z;vA=(.5+.5*sin(uT*1.8+ph*3.))*smoothstep(58.,18.,d)*smoothstep(1.5,5.,d);gl_PointSize=uPR*clamp(110./d,1.5,8.);}',
 fragmentShader:'varying float vA;void main(){float r=length(gl_PointCoord-.5);float a=smoothstep(.5,0.,r);gl_FragColor=vec4(1.,.84,.45,a*a*vA);}'});
{const g=new THREE.BufferGeometry(),a=new Float32Array(FFN*3),ph=new Float32Array(FFN);for(let i=0;i<FFN;i++){a[i*3]=Math.random()*110;a[i*3+1]=1+Math.random()*13;a[i*3+2]=Math.random()*110;ph[i]=Math.random()*6.28}
 g.setAttribute('position',new THREE.BufferAttribute(a,3));g.setAttribute('ph',new THREE.BufferAttribute(ph,1));const ff=new THREE.Points(g,ffMat);ff.frustumCulled=false;scene.add(ff)}

/* string lights along the course */
{const SPN=14,segs=Math.floor(FINISH_T*L/SPN),bul=[],wire=[],posts=[];const busy=(t0,t1,side)=>t0<dT(36)||STOPS.some(st=>(st.k==='sport'||st.k==='board')&&st.side===side&&t1>st.t-dT(4)&&t0<st.t+dT(48))||GANTRIES.some(([gt])=>t1>gt-dT(16)&&t0<gt+dT(26));
 for(const side of[-1,1]){const off=side*(HW+3.2);for(let i=0;i<segs;i++){const t0=i*SPN/L,t1=(i+1)*SPN/L;if(busy(t0,t1,side))continue;const a=at(t0,off,5.2),b=at(t1,off,5.2);posts.push(a.clone(),b.clone());
  let prev=null;for(let k=0;k<=10;k++){const q=k/10;const p=a.clone().lerp(b,q);p.y=5.15-1.1*4*q*(1-q);if(prev)wire.push(prev.x,prev.y,prev.z,p.x,p.y,p.z);prev=p;if(k>0&&k<10)bul.push(p.clone().setY(p.y-.16))}}}
 const BC=[0xffd27a,0xfff3d6,0xf2c230,0xd9b8ff];const bm=new THREE.InstancedMesh(new THREE.SphereGeometry(.12,10,8),new THREE.MeshBasicMaterial({color:0xffffff}),bul.length);const m4=new THREE.Matrix4(),c=new THREE.Color();
 bul.forEach((p,i)=>{m4.makeTranslation(p.x,p.y,p.z);bm.setMatrixAt(i,m4);bm.setColorAt(i,c.setHex(BC[i%4]))});scene.add(bm);
 const wg=new THREE.BufferGeometry();wg.setAttribute('position',new THREE.Float32BufferAttribute(wire,3));scene.add(new THREE.LineSegments(wg,new THREE.LineBasicMaterial({color:0x5a3a7a})));
 const pm=new THREE.InstancedMesh(new THREE.CylinderGeometry(.06,.08,5.2,6),lam(0x3b1660),posts.length);posts.forEach((p,i)=>{m4.makeTranslation(p.x,2.6,p.z);pm.setMatrixAt(i,m4)});scene.add(pm)}

/* buildings with lit windows */
const winTex=tex(64,128,(x,w,h)=>{x.fillStyle='#24113a';x.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=0;c<4;c++){const lit=Math.random()<.42;x.fillStyle=lit?(Math.random()<.5?'#f0d77a':'#ffe9b0'):'#120620';x.fillRect(6+c*15,6+r*15.5,8,10)}},true);
{const bm=[];for(let i=0;i<120;i++){const t=Math.random(),side=Math.random()<.5?-1:1,off=side*(110+Math.random()*260),w=18+Math.random()*30,h=30+Math.random()*120,d=18+Math.random()*30;
 const tx=winTex.clone();tx.needsUpdate=true;tx.repeat.set(Math.max(1,Math.round(w/14)),Math.max(1,Math.round(h/16)));
 const mat=new THREE.MeshLambertMaterial({color:0x2a1440,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.9});
 const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);b.position.copy(at(t,off,h/2));b.rotation.y=Math.random()*Math.PI;scene.add(b)}}

/* trees (instanced) */
{const n=narrow()?380:640;const cone=new THREE.InstancedMesh(mergeGeometries([new THREE.ConeGeometry(2.4,3.4,9).translate(0,-1.3,0),new THREE.ConeGeometry(1.85,3,9).translate(0,.45,0),new THREE.ConeGeometry(1.25,2.5,9).translate(0,1.85,0)]),lam(0xffffff),n),trunk=new THREE.InstancedMesh(new THREE.CylinderGeometry(.25,.32,1.6,5),lam(0x3a2418),n);
 const m=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new V3(),c=new THREE.Color();const greens=[0x1f4a3b,0x24563f,0x1b3f3a,0x2c3f5a,0x3a2a5a];
 for(let i=0;i<n;i++){let t=Math.random(),side=Math.random()<.5?-1:1,off=side*(HW+34+Math.random()*70);const k=.7+Math.random()*1.3;const p=at(t,off,0);
  q.setFromAxisAngle(new V3(0,1,0),Math.random()*6);s.set(k,k*(0.8+Math.random()*.6),k);m.compose(p.clone().setY(3*s.y+1.4*k),q,s);cone.setMatrixAt(i,m);cone.setColorAt(i,c.setHex(greens[i%greens.length]));m.compose(p.clone().setY(.8*k),q,new V3(k,k,k));trunk.setMatrixAt(i,m)}
 scene.add(cone,trunk)}

/* floodlights */
const beams=[];
for(let t=.02;t<.98;t+=.045){const side=Math.round(t*100)%2?1:-1;if(STOPS.some(st=>st.k==='sport'&&st.side===side&&t>st.t-dT(6)&&t<st.t+dT(38)))continue;const p=at(t,side*(HW+9),0);const g=new THREE.Group();g.position.copy(p);
 const pole=cyl(.22,.3,17,0x3b1660,6);pole.position.y=8.5;g.add(pole);const head=box(3.2,1.3,.6,basic(0xfff6d6));head.position.y=17.2;g.add(head);
 const gl=glow(18,0xfff2c8,.9);gl.position.y=17.2;g.add(gl);
 const cone=new THREE.Mesh(new THREE.ConeGeometry(7,17,20,1,true),basic(0xfff0c0,{transparent:true,opacity:.055,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));cone.position.y=8.6;g.add(cone);
 g.lookAt(at(t,0,0));head.rotation.x=-.3;cone.rotation.x=.32;cone.position.z=2.6;beams.push(cone);scene.add(g)}

/* ---------------- gantries ---------------- */
const startLamps=[];
function gantry(t,label){const g=new THREE.Group();g.position.copy(at(t,0,0));g.lookAt(at(t+.001,0,0));
 for(const s of[-1,1]){const p=box(.7,9.4,.7,0x2e0848);p.position.set(s*(HW+1.6),4.7,0);g.add(p);const f=box(1.6,.3,1.6,0x4a2266);f.position.set(s*(HW+1.6),.15,0);g.add(f)}
 const beam=box(HW*2+4.4,3,.9,0x1d0430);beam.position.y=10.3;g.add(beam);
 const sign=plane(HW*2+4,2.6,textTex(label,{w:2048,h:256,chev:true}),{mat:{emissive:0xffffff,emissiveIntensity:.35}});sign.material.emissiveMap=sign.material.map;sign.position.set(0,10.3,-.47);sign.rotation.y=Math.PI;g.add(sign);
 const back=sign.clone();back.position.z=.47;back.rotation.y=0;g.add(back);
 if(label==='START'){for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.SphereGeometry(.55,16,12),basic(0x5a1028));l.position.set((i-1)*2,8.1,-.5);const lg=glow(4,0xff4d6d,0);lg.position.copy(l.position);g.add(l,lg);startLamps.push([l,lg])}}
 scene.add(g);return g}
GANTRIES.forEach(([t,l])=>gantry(t,l));

/* ---------------- km markers + roadside signs ---------------- */
for(let k=5;k<=40;k+=5){const t=k/42.195*FINISH_T;const g=new THREE.Group();g.position.copy(at(t,-(HW+2.4),0));g.lookAt(at(t-.01,-(HW+2.4),0));
 const post=cyl(.08,.08,1.6,0xdddddd,5);post.position.y=.8;const s=plane(1.6,.9,textTex(k+'K',{w:256,h:144,bg:'#f7f5f0',fg:'#2e0848',border:false}));s.position.y=1.9;g.add(post,s);scene.add(g)}
SIGNS.forEach((txt,i)=>{const t=.05+i*.085+.02,side=i%2?1:-1;const g=new THREE.Group();g.position.copy(at(t,side*(HW+3.2),0));g.lookAt(at(t-.01,side*(HW+3.2),0));
 for(const s of[-1,1]){const p=cyl(.07,.07,2.4,0x2e0848,5);p.position.set(s*1.3,1.2,0);g.add(p)}const s=plane(3.2,1,textTex(txt,{w:1024,h:320,bg:i%3===0?'#f2c230':'#1d0430',fg:i%3===0?'#1d0430':'#f2c230',border:false}));s.position.y=2.4;g.add(s);scene.add(g)});

/* ---------------- crowds ---------------- */
const crowd=[];// {mesh index, base y, phase, pos}
const crowdPos=[];
function stand(t,side,len=34){const rows=3;for(let r=0;r<rows;r++){const off=side*(HW+4+r*1.5);
  const step=box(len,.7*(r+1),1.5,0x3b1660);const mid=at(t+dT(len/2),off,.35*(r+1));step.position.copy(mid);step.lookAt(at(t+dT(len/2)+.001,off,.35*(r+1)));step.rotateY(Math.PI/2);scene.add(step);
  for(let i=0;i<len/1.05;i++){const tt=t+dT(i*1.05+.5);const p=at(tt,off,.7*(r+1));crowdPos.push({p,ph:Math.random()*6,h:(r+1)*.7,c:HOUSES[(Math.random()*4)|0]})}}
 for(let i=0;i<len/1.9;i++){const tt=t+dT(i*1.9+1);const b=box(1.75,.95,.25,i%2?0xf7f5f0:0x9b6be0);b.position.copy(at(tt,side*(HW+2.5),.47));b.lookAt(at(tt+.001,side*(HW+2.5),.47));b.rotateY(Math.PI/2);scene.add(b)}}
stand(.0,1,30);stand(.0,-1,30);
GANTRIES.slice(1).forEach(([t],i)=>stand(t-dT(10),i%2?1:-1,30));
let bodies,heads;
{const n=crowdPos.length;bodies=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.28,.7,4,12),new THREE.MeshLambertMaterial({color:0xffffff}),n);heads=new THREE.InstancedMesh(new THREE.SphereGeometry(.22,14,10),new THREE.MeshLambertMaterial({color:0xffffff}),n);const c=new THREE.Color();
 crowdPos.forEach((o,i)=>{bodies.setColorAt(i,c.setHex(o.c));heads.setColorAt(i,c.setHex(SKIN[i%SKIN.length]))});scene.add(bodies,heads)}
setTimeout(()=>animCrowd(0,new V3(),true));
const _m=new THREE.Matrix4(),_q=new THREE.Quaternion(),_s=new V3(1,1,1),_v=new V3();
function animCrowd(time,camPos,all){crowdPos.forEach((o,i)=>{const dd=o.p.distanceTo(camPos);if(!all&&dd>140)return;const near=clamp(1-dd/60,0,1);const j=RM?0:Math.max(0,Math.sin(time*(5+near*4)+o.ph))*(.12+near*.55);
 _v.copy(o.p).setY(o.h+.7+j);_m.compose(_v,_q,_s);bodies.setMatrixAt(i,_m);_v.y+=.78;_m.compose(_v,_q,_s);heads.setMatrixAt(i,_m)});bodies.instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true}

/* ---------------- sport sets ---------------- */
const anim=[];// functions(time)
const POI=[];// {t, pos, kind}
function placeSet(stop,builder,lift=0){const off=stop.side*(HW+14);const tc=stop.t+dT(21);const g=new THREE.Group();g.position.copy(at(tc,off,0));g.lookAt(at(tc,0,0));const n0=anim.length;builder(g);for(let i=n0;i<anim.length;i++)anim[i]={f:anim[i],g};g.scale.setScalar(1.25);scene.add(g);
 POI.push({t:stop.t,pos:at(tc,off,1+lift),kind:'set'});return g}
function banner(g,title,sub,y=9,w=14){const bt=textTex(title,{w:2048,h:410,sub,size:220,bw:14});const s=new THREE.Mesh(new THREE.PlaneGeometry(w,w*.2),new THREE.MeshBasicMaterial({map:bt}));s.position.set(0,y,-6);g.add(s);for(const k of[-1,1]){const p=cyl(.12,.12,y,0x2e0848,5);p.position.set(k*w*.46,y/2,-6.1);g.add(p)}}
function lines(w,h,base,draw){return tex(w,h,(x)=>{x.fillStyle=base;x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=w/120;draw(x,w,h)})}

const B={
football(g){const turf=lines(1100,660,'#2f7a43',(x,w,h)=>{for(let i=0;i<10;i++){x.fillStyle=i%2?'#2f7a43':'#34864a';x.fillRect(i*w/10,0,w/10,h)}x.strokeRect(20,20,w-40,h-40);x.beginPath();x.moveTo(w/2,20);x.lineTo(w/2,h-20);x.stroke();x.beginPath();x.arc(w/2,h/2,90,0,7);x.stroke();for(const s of[0,1]){x.beginPath();x.arc(s?w-20:20,h/2,170,s?Math.PI/2:-Math.PI/2,s?Math.PI*1.5:Math.PI/2);x.stroke()}});
 g.add(groundPlane(22,13.2,turf));
 const netT=tex(128,128,(x,w,h)=>{x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=2;for(let i=0;i<=w;i+=16){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}},true);
 for(const s of[-1,1]){const gl=new THREE.Group();gl.position.x=s*10.6;[[-1.5],[1.5]].forEach(([z])=>{const p=cyl(.08,.08,2,0xffffff,6);p.position.set(0,1,z);gl.add(p)});const bar=cyl(.08,.08,3.1,0xffffff,6);bar.rotation.x=Math.PI/2;bar.position.y=2;gl.add(bar);
  const nt=netT.clone();nt.needsUpdate=true;nt.repeat.set(3,2);const back=plane(3,2,nt,{transparent:true,double:true});back.position.set(s*.9,1,0);back.rotation.y=Math.PI/2;gl.add(back);g.add(gl)}
 const pl=[];[[-6,-3,0],[-3,3,2],[4,-2,1],[7,3,3],[-9.6,0,2],[9.6,0,0]].forEach(([x,z,h])=>{const p=person(HOUSES[h]);p.position.set(x,0,z);g.add(p);pl.push(p)});
 const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(.32,1),lam(0xffffff));g.add(ball);const bs=glow(1.6,0xffffff,.35);g.add(bs);
 anim.push(t=>{const k=t*.8;ball.position.set(Math.sin(k)*8,.32+Math.abs(Math.sin(k*3))*1.1,Math.sin(k*1.7)*3.5);bs.position.copy(ball.position);ball.rotation.x=t*6;
  pl.forEach((p,i)=>{if(i<4){p.userData.pose='run';p.position.x=lerp(p.position.x,ball.position.x+(i%2?2:-2),.02);p.position.z=lerp(p.position.z,ball.position.z+(i<2?-1.5:1.5),.02);p.rotation.y=Math.atan2(ball.position.x-p.position.x,ball.position.z-p.position.z)}else p.position.z=lerp(p.position.z,ball.position.z*.4,.05)})});
 banner(g,'FOOTBALL','7-A-SIDE FUTSAL · COMMON GROUNDS')},
cricket(g){const field=new THREE.Mesh(new THREE.CircleGeometry(12,40),lam(0x2f7a43));field.rotation.x=-Math.PI/2;field.position.y=.03;g.add(field);
 const pitch=groundPlane(19,3,lines(760,120,'#c9b07a',(x,w,h)=>{x.strokeRect(70,8,0,h-16);x.beginPath();x.moveTo(70,8);x.lineTo(70,h-8);x.moveTo(w-70,8);x.lineTo(w-70,h-8);x.stroke()}));pitch.position.y=.06;g.add(pitch);
 for(const s of[-1,1]){for(let i=-1;i<=1;i++){const st=cyl(.05,.05,1.1,0xf2e2b3,6);st.position.set(s*8.6,.55,i*.18);g.add(st)}const bail=box(.04,.04,.45,0xf2e2b3);bail.position.set(s*8.6,1.12,0);g.add(bail)}
 const bat=person(HOUSES[2]);bat.position.set(-7.6,0,.6);g.add(bat);const batB=box(.12,1.2,.22,0xd9b77a);batB.position.set(.35,.9,-.3);bat.add(batB);
 const bow=person(HOUSES[3]);g.add(bow);const keep=person(HOUSES[0]);keep.position.set(-10,0,0);g.add(keep);
 [[0,9],[5,-8],[-3,-9],[9,6]].forEach(([x,z],i)=>{const f=person(HOUSES[i%4]);f.position.set(x,0,z);g.add(f)});
 const ball=new THREE.Mesh(new THREE.IcosahedronGeometry(.16,1),lam(0xe0313f));g.add(ball);
 anim.push(t=>{const c=(t*.45)%1;bow.position.set(9.5-Math.min(c,.4)*5,0,0);bow.rotation.y=-Math.PI/2;bow.userData.pose=c<.4?'run':'';if(c<.4){ball.position.set(bow.position.x,1.6,0)}else{const k=(c-.4)/.6;if(k<.45){const q=k/.45;ball.position.set(lerp(7.5,-7.4,q),lerp(1.8,.2,q)+(q>.7?(q-.7)*2:0),0)}else{const q=(k-.45)/.55;ball.position.set(lerp(-7.4,6,q),.2+Math.sin(q*Math.PI)*5,lerp(0,-7,q))}}
  batB.rotation.z=c>.55&&c<.7?-(c-.55)*14:0});
 banner(g,'CRICKET','6 OVERS A SIDE · COMMON GROUNDS')},
badminton(g){const court=groundPlane(13.4,6.1,lines(1072,488,'#2c6e5a',(x,w,h)=>{x.strokeRect(6,6,w-12,h-12);x.strokeRect(6,40,w-12,h-80);x.beginPath();x.moveTo(w/2-160,6);x.lineTo(w/2-160,h-6);x.moveTo(w/2+160,6);x.lineTo(w/2+160,h-6);x.moveTo(6,h/2);x.lineTo(w/2-160,h/2);x.moveTo(w/2+160,h/2);x.lineTo(w-6,h/2);x.stroke()}));g.add(court);
 for(const s of[-1,1]){const p=cyl(.05,.05,1.55,0xffffff,6);p.position.set(0,.78,s*3.1);g.add(p)}
 const nt=tex(256,64,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,6);x.strokeStyle='rgba(255,255,255,.6)';for(let i=0;i<w;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke()}for(let i=0;i<h;i+=8){x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}});
 const net=plane(6.2,.76,nt,{transparent:true,double:true});net.position.set(0,1.17,0);net.rotation.y=Math.PI/2;g.add(net);
 const pls=[[-4.5,-1.4,2],[-2.4,1.4,2],[4.5,1.3,3],[2.4,-1.4,3]].map(([x,z,h])=>{const p=person(HOUSES[h]);p.position.set(x,0,z);g.add(p);const r=box(.06,.7,.25,0xffffff);r.position.set(.3,1.6,0);p.add(r);return p});
 const sh=new THREE.Group();const cone=new THREE.Mesh(new THREE.ConeGeometry(.12,.22,8,1,true),lam(0xffffff,{side:THREE.DoubleSide}));cone.rotation.z=Math.PI/2;const tip=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),lam(0xffffff));tip.position.x=-.12;sh.add(cone,tip);sh.scale.setScalar(2);g.add(sh);
 anim.push(t=>{const c=(t*.55)%2,dir=c<1?1:-1,q=c%1;const zA=dir>0?-1.4:1.3,zB=dir>0?1.3:-1.4;sh.position.set(lerp(-4.2*dir,4.2*dir,q),1.8+Math.sin(q*Math.PI)*3.4,lerp(zA,zB,q));sh.rotation.y=dir>0?0:Math.PI;pls.forEach(p=>{p.rotation.y=Math.sin(t*3+p.position.x)*.4})});
 banner(g,'BADMINTON',"DOUBLES · WOMEN'S AND MEN'S")},
tt(g){const tops=[];for(const s of[-1,1]){const tg=new THREE.Group();tg.position.z=s*3.6;tg.scale.setScalar(2.2);
  const top=box(2.74,.08,1.525,new THREE.MeshLambertMaterial({map:lines(548,305,'#1d4f8a',(x,w,h)=>{x.lineWidth=4;x.strokeRect(2,2,w-4,h-4);x.beginPath();x.moveTo(0,h/2);x.lineTo(w,h/2);x.stroke()})}));top.position.y=.76;tg.add(top);
  for(const [x,z] of[[-1.2,-.6],[1.2,-.6],[-1.2,.6],[1.2,.6]]){const l=box(.06,.72,.06,0x222222);l.position.set(x,.36,z);tg.add(l)}
  const net=box(.02,.16,1.7,new THREE.MeshLambertMaterial({color:0xffffff,transparent:true,opacity:.75}));net.position.y=.88;tg.add(net);
  const a=person(HOUSES[s>0?0:2]);a.scale.setScalar(.45);a.position.set(-1.9,0,0);tg.add(a);const b=person(HOUSES[s>0?1:3]);b.scale.setScalar(.45);b.position.set(1.9,0,0);tg.add(b);
  for(const [p,c] of[[a,0xe0313f],[b,0x141414]]){const pad=cyl(.2,.2,.03,c,12);pad.rotation.z=Math.PI/2;pad.position.set(0,1.5,.6);p.add(pad)}
  const ball=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),basic(0xffffff));tg.add(ball);tops.push([ball,s]);g.add(tg)}
 anim.push(t=>tops.forEach(([b,s])=>{const c=(t*(s>0?1.1:1.3)+(s>0?0:.4))%2,dir=c<1?1:-1,q=c%1;const x=lerp(-1.6*dir,1.6*dir,q);const bounce=q<.55?.85+Math.sin(q/.55*Math.PI)*.35:.85+Math.sin((q-.55)/.45*Math.PI)*.3;b.position.set(x,bounce,Math.sin(t*2+s)*.3)}));
 banner(g,'TABLE TENNIS','DOUBLES · SMOKE AREA')},
chess(g){const n=8,sq=1.5;const bt=tex(512,512,(x,w,h)=>{const c=w/8;for(let i=0;i<8;i++)for(let j=0;j<8;j++){x.fillStyle=(i+j)%2?'#2e0848':'#efe6d2';x.fillRect(i*c,j*c,c,c)}});
 const base=box(n*sq+1,.3,n*sq+1,0xb8860b);base.position.y=.15;g.add(base);const top=groundPlane(n*sq,n*sq,bt);top.position.y=.31;g.add(top);
 const prof={pawn:[[0,0],[.45,0],[.45,.12],[.25,.2],[.18,.7],[.3,.78],[0,.78]],rook:[[0,0],[.5,0],[.5,.15],[.32,.25],[.32,1.0],[.42,1.05],[.42,1.3],[0,1.3]],bishop:[[0,0],[.48,0],[.48,.14],[.26,.25],[.2,1.1],[.3,1.3],[.12,1.55],[0,1.62]],queen:[[0,0],[.52,0],[.52,.15],[.28,.28],[.22,1.3],[.42,1.55],[.3,1.7],[0,1.82]],king:[[0,0],[.52,0],[.52,.15],[.3,.28],[.24,1.4],[.4,1.6],[.2,1.75],[0,1.78]]};
 const geo={};for(const k in prof)geo[k]=new THREE.LatheGeometry(prof[k].map(([a,b])=>new THREE.Vector2(a,b)),10);
 const sc=1.6;const pos=c=>(c-3.5)*sq;let knight;
 const setup=[['rook',0,0],['knight',1,0],['bishop',2,0],['queen',3,0],['king',4,0],['bishop',5,2],['rook',7,0],['pawn',0,1],['pawn',1,1],['pawn',2,1],['pawn',3,3],['pawn',4,3],['pawn',6,1],['pawn',7,1]];
 for(const side of[0,1]){const mat=side?M(0x9b6be0):M(0xf7f5f0);setup.forEach(([k,c,r])=>{let m;if(k==='knight'){m=new THREE.Group();const b=new THREE.Mesh(geo.pawn,mat);b.scale.set(1.2,.9,1.2);const h=box(.32,.6,.62,mat);h.position.set(0,.95,.08);h.rotation.x=-.4;m.add(b,h)}else m=new THREE.Mesh(geo[k],mat);m.scale.multiplyScalar(sc);const row=side?7-r:r;m.position.set(pos(c),.31,pos(row));g.add(m);if(k==='knight'&&side===0&&c===1)knight=m})}
 anim.push(t=>{const c=(t*.25)%2;const q=c<1?c:2-c;const e=q<.15?0:q>.85?1:(q-.15)/.7;knight.position.set(pos(1)+e*sq,.31+Math.sin(e*Math.PI)*2.2,pos(0)+e*sq*2)});
 banner(g,'CHESS','10 MIN GAMES · ONE PLAYER PER HOUSE')},
carrom(g){const S=9;const frame=box(S+1.2,.6,S+1.2,0x7a4a1f);frame.position.y=.6;g.add(frame);
 const bt=tex(720,720,(x,w,h)=>{x.fillStyle='#f2e2b3';x.fillRect(0,0,w,h);x.strokeStyle='#5a2d0c';x.lineWidth=5;x.beginPath();x.arc(w/2,h/2,90,0,7);x.stroke();x.beginPath();x.arc(w/2,h/2,26,0,7);x.fillStyle='#e0313f';x.fill();for(let i=0;i<4;i++){x.save();x.translate(w/2,h/2);x.rotate(i*Math.PI/2);x.strokeRect(-220,250,440,34);x.beginPath();x.moveTo(170,170);x.lineTo(290,290);x.stroke();x.restore()}x.fillStyle='#1a1a1a';for(const [a,b] of[[30,30],[w-30,30],[30,h-30],[w-30,h-30]]){x.beginPath();x.arc(a,b,30,0,7);x.fill()}});
 const top=groundPlane(S,S,bt);top.position.y=.92;g.add(top);
 const coins=[];for(let i=0;i<13;i++){const a=i/12*Math.PI*2,r=i===0?0:(i%2?.75:1.35);const c=cyl(.32,.32,.12,i===0?0xe0313f:i%2?0x1a1a1a:0xf7f5f0,16);c.position.set(Math.cos(a)*r,1,Math.sin(a)*r);g.add(c);coins.push(c)}
 const striker=cyl(.42,.42,.13,0xf2c230,18);g.add(striker);const pl=person(HOUSES[2]);pl.position.set(0,0,S/2+1.8);pl.rotation.y=Math.PI;g.add(pl);
 const hit=coins[3],home=hit.position.clone();
 anim.push(t=>{const c=(t*.35)%1;if(c<.3){striker.position.set(Math.sin(t*2)*.6,1,3.6)}else if(c<.5){const q=(c-.3)/.2;striker.position.set(0,1,lerp(3.6,home.z+.6,q))}else{striker.position.set(0,1,home.z+.6);const q=Math.min(1,(c-.5)/.4);hit.position.set(home.x+q*2.8,1,home.z-q*2.8);if(c>.95)hit.position.copy(home)}});
 banner(g,'CARROM','DOUBLES · GAMING AREA')},
snakes(g){const S=13;const bt=tex(1000,1000,(x,w,h)=>{const c=w/10;const col=['#f2c230','#9b6be0','#f7f5f0','#ff4d6d','#3ee0c5'];for(let r=0;r<10;r++)for(let i=0;i<10;i++){x.fillStyle=col[(r+i)%5];x.fillRect(i*c,(9-r)*c,c,c);const n=r*10+(r%2?10-i:i+1);x.fillStyle='rgba(29,4,48,.75)';x.font=`900 ${c*.32}px ${FONT}`;x.fillText(n,i*c+6,(9-r)*c+c*.34)}
  const snake=(pts,cl)=>{x.strokeStyle=cl;x.lineWidth=c*.28;x.lineCap='round';x.beginPath();x.moveTo(...pts[0]);for(let i=1;i<pts.length;i+=2)x.quadraticCurveTo(...pts[i],...pts[i+1]);x.stroke();x.fillStyle=cl;x.beginPath();x.arc(...pts[0],c*.24,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(pts[0][0]-6,pts[0][1]-5,5,0,7);x.arc(pts[0][0]+6,pts[0][1]-5,5,0,7);x.fill()};
  snake([[250,120],[420,260],[300,420],[180,580],[330,760]],'#2e7d32');snake([[780,250],[620,420],[760,560],[900,700],[700,880]],'#1d0430');snake([[520,520],[420,620],[520,700],[620,780],[480,930]],'#e65100');
  const ladder=(a,b,cc,d)=>{x.strokeStyle='#7a4a1f';x.lineWidth=12;const dx=d-b,dy=cc-a;const n=Math.hypot(dx,dy),ox=-(cc-a)/n*28,oy=(d-b)/n*28;x.beginPath();x.moveTo(a+ox,b+oy);x.lineTo(cc+ox,d+oy);x.moveTo(a-ox,b-oy);x.lineTo(cc-ox,d-oy);x.stroke();x.lineWidth=8;for(let k=.08;k<1;k+=.12){x.beginPath();x.moveTo(a+(cc-a)*k+ox,b+(d-b)*k+oy);x.lineTo(a+(cc-a)*k-ox,b+(d-b)*k-oy);x.stroke()}};
  ladder(150,920,250,560);ladder(650,700,850,330);ladder(450,350,520,60)});
 const mat=groundPlane(S,S,bt);mat.position.y=.06;g.add(mat);
 const ft=n=>tex(128,128,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1d0430';const P={1:[[64,64]],2:[[34,34],[94,94]],3:[[30,30],[64,64],[98,98]],4:[[34,34],[94,34],[34,94],[94,94]],5:[[30,30],[98,30],[64,64],[30,98],[98,98]],6:[[34,28],[94,28],[34,64],[94,64],[34,100],[94,100]]}[n];P.forEach(([a,b])=>{x.beginPath();x.arc(a,b,11,0,7);x.fill()})});
 const dice=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.8,1.8),[1,6,2,5,3,4].map(n=>new THREE.MeshLambertMaterial({map:ft(n)})));g.add(dice);
 const piece=person(HOUSES[3]);g.add(piece);const piece2=person(HOUSES[2]);g.add(piece2);const cell=i=>{const r=Math.floor(i/10),c=r%2?9-i%10:i%10;return new V3((c-4.5)*S/10,0,(4.5-r)*S/10)};
 anim.push(t=>{const c=(t*.3)%1;dice.position.set(-S/2-2.2,.9+Math.abs(Math.sin(t*3))*(c<.4?2:0),0);dice.rotation.set(c<.4?t*5:0,c<.4?t*3.3:0,0);const i=Math.floor(t*.3)%40;const a=cell((i*7)%100),b=cell((i*7+3)%100);piece.position.lerp(a,.05);piece2.position.lerp(b,.04)});
 banner(g,'SNAKES & LADDERS','HUMAN-SIZE · YOU ARE THE PIECE')},
tug(g){const line=groundPlane(.3,8,tex(8,8,(x)=>{x.fillStyle='#fff';x.fillRect(0,0,8,8)}));g.add(line);
 const team=new THREE.Group();g.add(team);const rope=cyl(.09,.09,20,0xd9b77a,6);rope.rotation.z=Math.PI/2;rope.position.y=1.15;team.add(rope);const flag=box(.06,.7,.5,basic(0xff4d6d));flag.position.set(0,.7,0);team.add(flag);
 const pulls=[];for(const s of[-1,1])for(let i=0;i<5;i++){const p=person(HOUSES[s<0?2:3]);p.position.set(s*(1.6+i*1.5),0,(i%2?.35:-.35));p.rotation.z=s*.38;p.rotation.y=s>0?-Math.PI/2:Math.PI/2;p.userData.pose='pull';team.add(p);pulls.push(p)}
 for(const s of[-1,1])for(let i=0;i<6;i++){const f=person(HOUSES[(i+(s>0?1:0))%4]);f.position.set(i*1.8-4.5,0,s*5);f.rotation.y=s>0?Math.PI:0;f.userData.pose='cheer';g.add(f);anim.push(t=>{f.position.y=Math.max(0,Math.sin(t*7+i+s))*.4})}
 anim.push(t=>{team.position.x=Math.sin(t*.7)*1.4+Math.sin(t*2.3)*.2;pulls.forEach((p,i)=>{p.rotation.z=(i<5?-1:1)*(.35+Math.sin(t*4+i)*.06)})});
 banner(g,'TUG OF WAR','BEST-OF-3 FINAL · FINALE SATURDAY')},
desk(g){const stage=box(14,.6,8,0x2e0848);stage.position.y=.3;g.add(stage);const edge=box(14.1,.08,.1,basic(C.gold));edge.position.set(0,.62,4);g.add(edge);
 const desk=box(6,1,1.4,0xf7f5f0);desk.position.set(-2.5,1.1,0);g.add(desk);const front=plane(5.9,.9,textTex('ESCALATION DESK',{w:1024,h:160,bg:'#f2c230',fg:'#1d0430',border:false}));front.position.set(-2.5,1.1,.71);g.add(front);
 for(let i=0;i<3;i++){const p=person(HOUSES[i+1]);p.position.set(-4.5+i*2,.6,-1.1);g.add(p)}
 const pod=box(1.1,1.4,.9,0x9b6be0);pod.position.set(4.2,1.3,.8);g.add(pod);const sp=person(HOUSES[0]);sp.position.set(4.2,.6,-.2);g.add(sp);const mic=cyl(.03,.03,1.7,0x111111,5);mic.position.set(4.2,1.45,1.3);g.add(mic);
 const scr=tex(1024,512,()=>{});const screen=plane(10,5,scr,{mat:{emissive:0xffffff,emissiveIntensity:.8}});screen.material.emissiveMap=scr;screen.position.set(0,5.4,-3.6);g.add(screen);
 const frame=box(10.4,5.4,.3,0x1d0430);frame.position.set(0,5.4,-3.8);g.add(frame);
 const prods=['A smart umbrella that only opens indoors','Bottled Lahore winter fog','A subscription service for single socks','An alarm clock that negotiates with you','Wi-Fi boosters for houseplants','A GPS tracker for TV remotes','A fridge that locks itself after midnight','Noise-cancelling headphones for dogs'];
 let last=-1;const draw=i=>{const x=scr.userData.x,w=1024,h=512;x.fillStyle='#1d0430';x.fillRect(0,0,w,h);x.fillStyle='#f2c230';x.font=`600 30px "JetBrains Mono", monospace`;x.fillText('PITCH DECK ROULETTE · SPIN '+String(i+1).padStart(2,'0'),48,70);if('fontStretch' in x)x.fontStretch='condensed';x.font=`900 74px ${FONT}`;x.fillStyle='#f7f5f0';
  const words=prods[i%prods.length].toUpperCase().split(' ');let line='',y=200;for(const wd of words){if(x.measureText(line+wd).width>w-96){x.fillText(line,48,y);line='';y+=82}line+=wd+' '}x.fillText(line,48,y);x.fillStyle='#9b6be0';x.fillRect(48,h-80,(i%5+1)/5*(w-96),18);scr.needsUpdate=true};
 const tiles='SPEAKPITCHSPELL'.split('');tiles.forEach((c,i)=>{const t=plane(.8,.8,textTex(c,{w:128,h:128,bg:'#f7f5f0',fg:'#1d0430',border:false,size:90}));t.position.set(-5.5+i*.78,2.9+Math.sin(i)*.2,2.4);g.add(t);anim.push(tt=>{t.position.y=2.9+Math.sin(tt*2+i*.6)*.25})});
 anim.push(t=>{const i=Math.floor(t/2.6);if(i!==last){last=i;draw(i)}});
 banner(g,'ESCALATION DESK','FRI 25 DEC · FROM 12 AM',10.5,16)},
cup(g){const pl=[[2.6,.8,0x2e0848],[2,.8,0x3b0f5c],[1.5,.8,0x4a2266]];let y=0;pl.forEach(([r,h,c])=>{const m=cyl(r,r,h,c,24);m.position.y=y+h/2;g.add(m);y+=h});
 const gold=new THREE.MeshStandardMaterial({color:0xf2c230,metalness:.85,roughness:.25,emissive:0x5a3c00,emissiveIntensity:.6});
 const tro=new THREE.Group();tro.position.y=y;g.add(tro);
 const prof=[[0,0],[1,0],[1,.2],[.35,.4],[.25,1.2],[.5,1.5],[1.4,2.2],[1.7,3.6],[1.6,3.7],[0,3.7]].map(([a,b])=>new THREE.Vector2(a*1.3,b*1.3));tro.add(new THREE.Mesh(new THREE.LatheGeometry(prof,28),gold));
 for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(.8,.13,8,20,Math.PI),gold);h.position.set(s*2.2,3.6,0);h.rotation.z=s*Math.PI/2;tro.add(h)}
 const gl=glow(16,0xf2c230,.7);gl.position.y=y+3;g.add(gl);const spot=new THREE.PointLight(0xffd36a,40,30,1.6);spot.position.set(0,y+8,4);g.add(spot);
 for(let i=0;i<14;i++){const r=new THREE.Mesh(new THREE.BoxGeometry(.3,12,.02),basic(0xf2c230,{transparent:true,opacity:.08,blending:THREE.AdditiveBlending,depthWrite:false}));r.position.y=y+3;r.rotation.z=i/14*Math.PI;g.add(r);anim.push(t=>{r.rotation.z=i/14*Math.PI+t*.15})}
 anim.push(t=>{tro.rotation.y=t*.6;tro.position.y=y+Math.sin(t*1.4)*.15});
 banner(g,'THE HOUSE CUP','LIFTED SAT 26 DEC · CLOSING CEREMONY',12,15)}
};
STOPS.forEach(s=>{if(s.k==='sport')placeSet(s,B[s.s],s.s==='cup'?3:0)});

/* ---------------- billboards (CSS3D) ---------------- */
const boards=[];
STOPS.forEach(s=>{if(s.k!=='board')return;const el=document.getElementById(s.b);if(!el)return;el.classList.add('board');const o=new CSS3DObject(el);scene.add(o);
 const legs=[box(.35,1,.35,0x2e0848),box(.35,1,.35,0x2e0848)];legs.forEach(l=>scene.add(l));const feet=[box(1.6,.2,1.6,0x4a2266),box(1.6,.2,1.6,0x4a2266)];feet.forEach(f=>scene.add(f));
 boards.push({s,o,el,legs,feet});POI.push({t:s.t,pos:new V3(),kind:'board',ref:boards.at(-1)})});
function layoutBoards(){const nar=narrow();document.body.classList.toggle('narrow',nar);cam.fov=nar?72:58;cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
 const tc=cam.clone();
 boards.forEach(b=>{const s=b.s;const tb=s.t+dT(nar?15:19);const off=s.side*(nar?HW*.4:HW+5.5);const camP=at(s.t,CAMOFF,2.3);const base=at(tb,off,0);
  const ew=b.el.offsetWidth,eh=b.el.offsetHeight;const lw=nar?.97:.62;
  const place=sc=>{const wh=eh*sc,y=wh/2+(nar?1.2:1.8);b.o.position.copy(base).setY(y);b.o.scale.setScalar(sc);b.o.lookAt(camP.clone().setY(y));b.o.updateMatrixWorld();return [wh,y]};
  let sc=10/ew;let [wh,y]=place(sc);
  for(let it=0;it<5;it++){tc.position.copy(camP);tc.lookAt(at(s.t+dT(22),CAMOFF*.6,1.9).lerp(b.o.position,lw));tc.updateMatrixWorld();
   const right=new V3(1,0,0).applyQuaternion(b.o.quaternion);const half=ew*sc/2;const c=b.o.position;
   const pl=c.clone().addScaledVector(right,-half).project(tc),pr=c.clone().addScaledVector(right,half).project(tc),pt=c.clone().setY(c.y+wh/2).project(tc),pb=c.clone().setY(c.y-wh/2).project(tc);
   const fw=Math.abs(pr.x-pl.x)/2,fh=Math.abs(pt.y-pb.y)/2;const topL=1-2*(nar?122:132)/innerHeight;const kt=(topL-pb.y)/Math.max(.001,pt.y-pb.y);const k=Math.min((nar?.84:.5)/fw,(nar?.62:.78)/fh,kt);sc*=k;[wh,y]=place(sc)}
  const right=new V3(1,0,0).applyQuaternion(b.o.quaternion);const legH=y-wh/2;b.legs.forEach((l,i)=>{const p=base.clone().addScaledVector(right,(i?1:-1)*ew*sc*.32);l.scale.y=Math.max(.01,legH);l.position.copy(p).setY(legH/2);b.feet[i].position.copy(p).setY(.1)});
  b.poi=b.o.position.clone()});
 POI.forEach(p=>{if(p.kind==='board')p.pos.copy(p.ref.poi)})}

/* ---------------- pacer light + confetti ---------------- */
const pacer=new THREE.Mesh(new THREE.SphereGeometry(.3,16,12),basic(0xfff2b0));const pg=glow(4,0xf2c230,1);scene.add(pacer,pg);
/* ---------------- finale: Inteliqo statue, ball, fireworks ---------------- */
const FIN_T=STOPS[STOPS.length-1].t;
const statue=new THREE.Group();statue.position.copy(at(FIN_T+dT(44),-1.2,0));statue.lookAt(at(FIN_T,CAMOFF,0));scene.add(statue);
const goldM=new THREE.MeshStandardMaterial({color:0xf2c230,metalness:.8,roughness:.3,emissive:0x5a3c00,emissiveIntensity:.7});
{const a=cyl(4.4,4.8,.9,0x2e0848,40);a.position.y=.45;const b=cyl(3.5,3.8,.9,0x3b0f5c,40);b.position.y=1.35;const r=new THREE.Mesh(new THREE.TorusGeometry(3.62,.09,8,64),goldM);r.rotation.x=Math.PI/2;r.position.y=1.82;statue.add(a,b,r);
 const mono=box(5.4,6.6,1.1,0x1d0430);mono.position.y=5.1;statue.add(mono);
 for(const [w,h,x,y] of [[5.7,.2,0,8.4],[5.7,.2,0,1.8],[.2,6.8,-2.75,5.1],[.2,6.8,2.75,5.1]]){const f=new THREE.Mesh(new THREE.BoxGeometry(w,h,1.22),goldM);f.position.set(x,y,0);statue.add(f)}
 const plate=new THREE.Mesh(new THREE.PlaneGeometry(4.4,.86),new THREE.MeshBasicMaterial({map:textTex('SPORTS WEEK 2026',{w:1024,h:200,bg:'#1d0430',fg:'#f2c230',border:false,size:120})}));plate.position.set(0,2.9,.56);statue.add(plate);
 const lg=document.querySelector('#top .id img');if(lg)new THREE.TextureLoader().load(lg.src,t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=renderer.capabilities.getMaxAnisotropy();const im=t.image,w=4.5,h=Math.min(3.4,w*im.height/im.width);for(const s of[1,-1]){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true}));m.position.set(0,5.7,s*.565);if(s<0)m.rotation.y=Math.PI;statue.add(m)}});
 const bowl=new THREE.Mesh(new THREE.LatheGeometry([[0,0],[.4,0],[.26,.3],[.3,.6],[1.1,1.25],[1.25,1.4],[0,1.15]].map(([x,y])=>new THREE.Vector2(x,y)),28),goldM);bowl.position.y=8.5;statue.add(bowl);
 const sg=glow(26,0x9b6be0,.32);sg.position.y=5;statue.add(sg)}
const restP=new V3(),ballP=new V3();
let msgMesh=null;function makeMsg(){if(msgMesh)return;const t=tex(2048,560,(x,w,h)=>{x.clearRect(0,0,w,h);if('fontStretch' in x)x.fontStretch='condensed';x.textAlign='center';x.textBaseline='middle';const L1='MAY THE BEST HOUSE WIN';let s=240;x.font=`900 ${s}px ${FONT}`;while(x.measureText(L1).width>w-140){s-=8;x.font=`900 ${s}px ${FONT}`}x.shadowColor='rgba(242,194,48,.65)';x.shadowBlur=46;x.fillStyle='#f2c230';x.fillText(L1,w/2,h*.4);x.shadowBlur=0;x.fillText(L1,w/2,h*.4);x.fillStyle='#ece3ff';x.font=`600 56px "JetBrains Mono", monospace`;x.fillText("YOU'VE RUN THE WHOLE COURSE · SEE YOU ON THE FIELD",w/2,h*.83)});
 msgMesh=new THREE.Mesh(new THREE.PlaneGeometry(30,30*560/2048),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,fog:false,opacity:0}));msgMesh.position.set(0,18.5,0);msgMesh.renderOrder=5;msgMesh.scale.setScalar(narrow()?.55:1);statue.add(msgMesh)}
const FW_N=1500,fwG=new THREE.BufferGeometry(),fwP=new Float32Array(FW_N*3),fwC=new Float32Array(FW_N*3),fwV=new Float32Array(FW_N*3),fwB=new Float32Array(FW_N*3),fwL=new Float32Array(FW_N),fwL0=new Float32Array(FW_N);let fwI=0,fwAct=0;
for(let i=0;i<FW_N;i++)fwP[i*3+1]=-999;fwG.setAttribute('position',new THREE.BufferAttribute(fwP,3));fwG.setAttribute('color',new THREE.BufferAttribute(fwC,3));
const fw=new THREE.Points(fwG,new THREE.PointsMaterial({size:1.1,map:glowTex,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));fw.frustumCulled=false;scene.add(fw);
const FWC=[[0xf2c230,0xfff2b0],[0x9b6be0,0xe6dbff],[0xf7f5f0,0xf2c230],[0xff4d6d,0xf2c230],[0x7c3fd1,0xf2c230]];
function burst(c){const pair=FWC[(Math.random()*FWC.length)|0].map(h=>new THREE.Color(h));const n=160,sp=7+Math.random()*4;for(let k=0;k<n;k++){const i=fwI;fwI=(fwI+1)%FW_N;const u=Math.random()*2-1,th=Math.random()*6.283,r=Math.sqrt(1-u*u),s=sp*(.85+Math.random()*.3);
 fwV[i*3]=r*Math.cos(th)*s;fwV[i*3+1]=u*s;fwV[i*3+2]=r*Math.sin(th)*s;fwP[i*3]=c.x;fwP[i*3+1]=c.y;fwP[i*3+2]=c.z;const col=k%3?pair[0]:pair[1];fwB[i*3]=col.r;fwB[i*3+1]=col.g;fwB[i*3+2]=col.b;fwL[i]=fwL0[i]=1.3+Math.random()*.9}fwAct=3}
const rk=[],rkG=new THREE.BufferGeometry(),rkP=new Float32Array(30);for(let i=0;i<10;i++)rkP[i*3+1]=-999;rkG.setAttribute('position',new THREE.BufferAttribute(rkP,3));
const rkPts=new THREE.Points(rkG,new THREE.PointsMaterial({size:1.6,map:glowTex,color:0xfff2c8,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));rkPts.frustumCulled=false;scene.add(rkPts);
function launch(){if(rk.length>=10)return;const x=(Math.random()*2-1)*(narrow()?9:15);const b=statue.localToWorld(new V3(x,13+Math.random()*10,-3-Math.random()*8));const a=statue.localToWorld(new V3(x*.35,2,-2));rk.push({a,b,t:0})}
function stepFX(dt){for(let i=rk.length-1;i>=0;i--){const r=rk[i];r.t+=dt/.65;if(r.t>=1){burst(r.b);rk.splice(i,1)}}for(let i=0;i<10;i++){const r=rk[i];if(r){const e=1-Math.pow(1-r.t,2);rkP[i*3]=r.a.x+(r.b.x-r.a.x)*e;rkP[i*3+1]=r.a.y+(r.b.y-r.a.y)*e;rkP[i*3+2]=r.a.z+(r.b.z-r.a.z)*e}else rkP[i*3+1]=-999}rkG.attributes.position.needsUpdate=true;
 if(fwAct<=0)return;fwAct-=dt;const dr=Math.pow(.35,dt);for(let i=0;i<FW_N;i++){if(fwL[i]<=0)continue;fwL[i]-=dt;const k=Math.max(0,fwL[i]/fwL0[i]);fwV[i*3+1]-=4.2*dt;fwV[i*3]*=dr;fwV[i*3+1]*=dr;fwV[i*3+2]*=dr;fwP[i*3]+=fwV[i*3]*dt;fwP[i*3+1]+=fwV[i*3+1]*dt;fwP[i*3+2]+=fwV[i*3+2]*dt;const f=k*k*(.75+.25*Math.random());fwC[i*3]=fwB[i*3]*f;fwC[i*3+1]=fwB[i*3+1]*f;fwC[i*3+2]=fwB[i*3+2]*f;if(fwL[i]<=0)fwP[i*3+1]=-999}fwG.attributes.position.needsUpdate=true;fwG.attributes.color.needsUpdate=true}
let finShow=false,finClock=0,nextBurst=0,msgO=0;
function finale(pt,dt,time){const u=clamp((tCur-(FIN_T-dT(30)))/dT(30),0,1),e=u*u*(3-2*u);
 if(e>0){statue.updateMatrixWorld();restP.set(0,10.15,0);statue.localToWorld(restP);ballP.copy(pt).lerp(restP,e);ballP.y+=Math.sin(e*Math.PI)*7;pacer.position.copy(ballP);pg.position.copy(ballP)}
 pg.scale.setScalar(4*(1+e*1.4+(finShow?Math.sin(time*3)*.12:0)));
 if(u>.995&&!finShow){finShow=true;finClock=0;nextBurst=.3;makeMsg();if(started)cheer()}
 if(u<.9&&finShow)finShow=false;
 if(finShow){finClock+=dt;if(!RM&&finClock>=nextBurst){launch();if(finClock<2.6&&Math.random()<.5)launch();nextBurst+=finClock<3?.5:1+Math.random()*.7}}
 if(msgMesh){msgO=damp(msgO,finShow&&finClock>.8?1:0,3,dt);msgMesh.material.opacity=msgO;msgMesh.visible=msgO>.01}
 stepFX(dt)}

let conf=null;function confetti(){if(conf||RM)return;const n=700,g=new THREE.BufferGeometry(),p=new Float32Array(n*3),c=new Float32Array(n*3),v=[];const base=at(FINISH_T,0,11);const col=[0xf7f5f0,0x9b6be0,0xf2c230,0xff4d6d,0x1a1a1a].map(h=>new THREE.Color(h));
 for(let i=0;i<n;i++){p.set([base.x+(Math.random()-.5)*16,base.y+Math.random()*3,base.z+(Math.random()-.5)*6],i*3);const k=col[i%col.length];c.set([k.r,k.g,k.b],i*3);v.push([(Math.random()-.5)*.25,Math.random()*.25,(Math.random()-.5)*.25])}
 g.setAttribute('position',new THREE.BufferAttribute(p,3));g.setAttribute('color',new THREE.BufferAttribute(c,3));conf={pts:new THREE.Points(g,new THREE.PointsMaterial({size:.32,vertexColors:true})),v,life:0};scene.add(conf.pts)}
function stepConf(){if(!conf)return;const a=conf.pts.geometry.attributes.position.array;for(let i=0;i<conf.v.length;i++){const v=conf.v[i];v[1]-=.006;a[i*3]+=v[0];a[i*3+1]=Math.max(.05,a[i*3+1]+v[1]);a[i*3+2]+=v[2];v[0]*=.99;v[2]*=.99}conf.pts.geometry.attributes.position.needsUpdate=true;if(++conf.life>900){scene.remove(conf.pts);conf=null}}

/* ---------------- sound ---------------- */
const S={ctx:null,on:false};
const music=new Audio();music.loop=true;music.preload='auto';music.src='song.mp3';let musicOk=true,musicFade=0;music.addEventListener('error',()=>{musicOk=false});
function musicOn(on){if(!musicOk)return;clearInterval(musicFade);if(on){music.volume=0;const p=music.play();if(p)p.catch(()=>{});musicFade=setInterval(()=>{music.volume=Math.min(.8,music.volume+.04);if(music.volume>=.8)clearInterval(musicFade)},60)}else music.pause()}
function audio(){if(S.ctx)return S.ctx;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;const x=new AC();S.ctx=x;S.master=x.createGain();S.master.gain.value=0;S.master.connect(x.destination);
 const len=x.sampleRate*4,buf=x.createBuffer(2,len,x.sampleRate);for(let ch=0;ch<2;ch++){const d=buf.getChannelData(ch);let l=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;l=(l+.02*w)/1.02;d[i]=l*3+w*.08*(.6+.4*Math.sin(i/x.sampleRate*3.1+ch))}}
 const src=x.createBufferSource();src.buffer=buf;src.loop=true;const bp=x.createBiquadFilter();bp.type='bandpass';bp.frequency.value=650;bp.Q.value=.5;S.crowd=x.createGain();S.crowd.gain.value=.05;src.connect(bp).connect(S.crowd).connect(S.master);src.start();return x}
function tone(f,d=.15,type='square',v=.12,when=0,slide){const x=S.ctx;if(!x||!S.on)return;const o=x.createOscillator(),g=x.createGain();o.type=type;o.frequency.setValueAtTime(f,x.currentTime+when);if(slide)o.frequency.exponentialRampToValueAtTime(slide,x.currentTime+when+d);g.gain.setValueAtTime(v,x.currentTime+when);g.gain.exponentialRampToValueAtTime(.0001,x.currentTime+when+d);o.connect(g).connect(S.master);o.start(x.currentTime+when);o.stop(x.currentTime+when+d+.05)}
const thump=v=>tone(95,.09,'sine',v,0,55);
let cheerTill=0;function cheer(){cheerTill=performance.now()+2200;if(!S.ctx||!S.on)return;const g=S.crowd.gain,n=S.ctx.currentTime;g.cancelScheduledValues(n);g.setTargetAtTime(.55,n,.15);g.setTargetAtTime(.1,n+1.4,.6)}
function whistle(){for(let i=0;i<3;i++)tone(2900+i*40,.18,'triangle',.07,i*.22)}
function setSound(on){S.on=on;musicOn(on);if(on){audio();S.ctx&&S.ctx.resume()}if(S.ctx)S.master.gain.setTargetAtTime(on?.9:0,S.ctx.currentTime,.12);document.querySelectorAll('.snd').forEach(b=>{b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Sound on':'Sound off'})}
document.querySelectorAll('.snd').forEach(b=>b.addEventListener('click',()=>setSound(!S.on)));

/* ---------------- scroll ↔ course ---------------- */
const N=STOPS.length;let unit=1,started=false,tgt=null,stepLock=0;
function sizeScroll(){unit=innerHeight*1.15;$('#spacer').style.height=(innerHeight+(N-1+.55)*unit)+'px'}
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function tFromS(s){if(s<=0)return STOPS[0].t;if(s>=N-1){return STOPS[N-1].t+Math.min(1,(s-(N-1))/.55)*dT(6)}const i=Math.floor(s),f=s-i,a=STOPS[i].t,b=STOPS[i+1].t,dw=.3,cr=dT(3);return f<dw?a+f/dw*cr:a+cr+(b-a-cr)*ease((f-dw)/(1-dw))}
const sNow=()=>scrollY/unit;
window.__jump=i=>{tgt=i;stepLock=performance.now()+750;scrollTo({top:Math.round(i*unit),behavior:RM?'auto':'smooth'})};

/* ---------------- UI wiring ---------------- */
const hud={s:$('#hS'),n:$('#hN'),k:$('#hK'),p:$('#hP'),t:$('#hT'),bar:$('#prog')};
const sp=$('#sport');
function showSport(key,side){if(!key){sp.classList.remove('on');sp.dataset.k='';return}sp.classList.toggle('r',side<0);if(sp.dataset.k===key){sp.classList.add('on');return}sp.dataset.k=key;const d=SP[key];
 const when=SC.filter(r=>r[2]===key).map(r=>[DOW(r[0])+' '+r[0]+' Dec',r[1]+' · '+r[3]]);
 sp.innerHTML=`<div class="sp-k">${key==='desk'||key==='cup'?'Stage '+(key==='desk'?'06':'07'):'Competition'} · ${WHERE[key]}</div><h3>${d.n}</h3><div class="sp-tag">${d.tag}</div><p>${d.f}</p><dl>${when.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}${d.x.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><button class="pill" data-open="${d.open}">${key==='cup'?'How the Cup is decided':key==='desk'?'See the three segments':'Formats & rules'}</button>`;
 sp.classList.remove('on');void sp.offsetWidth;sp.classList.add('on')}

/* map */
{const svg=$('#mapsvg');const n=200,pts2=[];let minx=1e9,maxx=-1e9,minz=1e9,maxz=-1e9;for(let i=0;i<=n;i++){const p=P(i/n);pts2.push(p);minx=Math.min(minx,p.x);maxx=Math.max(maxx,p.x);minz=Math.min(minz,p.z);maxz=Math.max(maxz,p.z)}
 const W=170,H=420,pad=18;const sx=x=>pad+(x-minx)/(maxx-minx||1)*(W-pad*2),sy=z=>H-pad-(z-maxz)/(minz-maxz)*(H-pad*2);
 const d='M'+pts2.map(p=>sx(p.x).toFixed(1)+' '+sy(p.z).toFixed(1)).join(' L');
 svg.innerHTML=`<path d="${d}" fill="none" stroke="#4a2266" stroke-width="5" stroke-linecap="round"/><path id="mapdone" d="${d}" fill="none" stroke="#f2c230" stroke-width="5" stroke-linecap="round"/>`+STOPS.map((s,i)=>{const p=P(s.t);return `<circle cx="${sx(p.x)}" cy="${sy(p.z)}" r="${s.k==='sport'?3.5:6}" fill="#1d0430" stroke="#f7f5f0" stroke-width="2" data-i="${i}"/>`}).join('')+`<circle id="mapme" r="7" fill="#f2c230"/>`;
 window.__mapPt=t=>{const p=P(t);return [sx(p.x),sy(p.z)]};
 const done=$('#mapdone');const len=done.getTotalLength();done.style.strokeDasharray=len;window.__mapProg=t=>{done.style.strokeDashoffset=len*(1-t)}}

/* ---------------- frame loop ---------------- */
let tCur=STOPS[0].t,tVel=0,last=performance.now(),runStart=0,stepAcc=0,prevCam=new V3(),spd=0,finished=false,passed=new Set();
const look=new V3(),lookS=new V3(),tmp=new V3(),fwd=new V3(),poiP=new V3();let lookInit=false,liftS=0,lastStage=-1,lastKi=0,snapNext=false,snapCam=false,lastAt0=null,ftAvg=16,ftT=0,pr=renderer.getPixelRatio();
const txt=(el,v)=>{if(el._v!==v){el._v=v;el.textContent=v}};
const damp=(a,b,l,dt)=>lerp(a,b,1-Math.exp(-l*dt));
const mapEl=$('#map'),mapMe=$('#mapme');
function frame(now){const raw=(now-last)/1000;const dt=Math.min(.05,raw);last=now;const time=now/1000;
 ftAvg=lerp(ftAvg,raw*1000,.05);ftT+=raw;if(ftT>2){ftT=0;if(ftAvg>24&&pr>1){pr=Math.max(1,pr-.25);renderer.setPixelRatio(pr);renderer.setSize(innerWidth,innerHeight)}}
 const s=started?sNow():0;const tT=tFromS(s);
 if(RM||snapNext){tCur=tT;tVel=0}else{const k=26,c=2*Math.sqrt(k),n=4,h=dt/n;for(let i=0;i<n;i++){tVel+=(k*(tT-tCur)-c*tVel)*h;tCur+=tVel*h}}
 const nar=narrow();let wsum=0,wmax=0,lift=0;poiP.set(0,0,0);
 for(const p of POI){const k=Math.exp(-Math.pow((tCur-p.t)/dT(p.kind==='set'?42:36),2));if(k<.001)continue;const lw=p.kind==='set'?(nar?.97:.92):(nar?.97:.62);const w=k*lw;poiP.addScaledVector(p.pos,w);if(p.kind==='set'&&nar)poiP.y-=5.5*w;wsum+=w;wmax=Math.max(wmax,w);if(p.kind==='set')lift+=k*(nar?8:6.5)}
 liftS=damp(liftS,lift,3,dt);if(snapNext){liftS=lift;lookInit=false;snapNext=false;snapCam=true;GANTRIES.forEach(([t],i)=>{if(i&&tCur>t)passed.add(i)})}
 const bob=RM?0:Math.sin(time*8.5)*Math.min(.09,spd*.003);
 const camP=at(tCur,CAMOFF,2.3+liftS+bob);
 if(!started&&!RM)camP.addScaledVector(RT(tCur),Math.sin(time*.3)*.6);
 cam.position.copy(camP);
 look.copy(at(tCur+dT(22),CAMOFF*.6,1.9));if(wsum>0){tmp.copy(poiP).multiplyScalar(1/wsum);look.lerp(tmp,Math.min(1,wmax))}
 if(!lookInit){lookS.copy(look);lookInit=true}else lookS.lerp(look,1-Math.exp(-(RM?30:5)*dt));cam.lookAt(lookS);
 if(snapCam){prevCam.copy(camP);snapCam=false;spd=0}const moved=camP.distanceTo(prevCam);prevCam.copy(camP);spd=damp(spd,moved/Math.max(dt,.001),4,dt);if(started&&spd>1.5){stepAcc+=moved;if(stepAcc>1.6){stepAcc=0;thump(Math.min(.22,spd*.012))}}
 const pt=at(tCur+dT(13),GOLDOFF,.55+(RM?0:Math.abs(Math.sin(time*5))*.25));pacer.position.copy(pt);pg.position.copy(pt);finale(pt,dt,time);
 if(!RM)for(let i=0;i<beams.length;i++)beams[i].material.opacity=.045+Math.sin(time*2+i)*.012;
 animCrowd(time,camP);animPeeps(time,camP);sky.position.copy(camP);hills.position.set(camP.x,0,camP.z);ffMat.uniforms.uT.value=time;ffMat.uniforms.uC.value.copy(camP);ffMat.uniforms.uPR.value=renderer.getPixelRatio();for(const a of anim){if(a.g.position.distanceToSquared(camP)<40000)a.f(time)}stepConf();
 cam.getWorldDirection(fwd);for(const b of boards){tmp.copy(b.o.position).sub(camP);const d=tmp.length(),front=tmp.dot(fwd)>0;const o=front?Math.round(clamp(1-(d-60)/50,0,1)*50)/50:0;if(b._o!==o){b._o=o;b.el.style.opacity=o;b.el.style.visibility=o<.02?'hidden':'visible';b.el.style.pointerEvents=o>.6?'auto':'none'}}
 const ki=Math.round(clamp(s,0,N-1)),stop=STOPS[ki],near=Math.abs(s-ki)<.32;if(ki!==lastKi){lastKi=ki;window.__onStop&&window.__onStop(ki)}
 txt(hud.k,(clamp(tCur/FINISH_T,0,1)*42.195).toFixed(3).padStart(6,'0'));txt(hud.s,String(stop.st+1).padStart(2,'0'));
 txt(hud.n,stop.k==='sport'&&stop.st===4?SP[stop.s].n:STAGES[stop.st]);hud.bar.style.transform=`scaleX(${clamp(tCur/STOPS[N-1].t,0,1).toFixed(4)})`;
 const kmps=spd*42.195/(FINISH_T*L);const pace=spd>.8?1/(kmps*60):0;
 txt(hud.p,pace>0&&pace<60?Math.floor(pace)+"'"+String(Math.floor(pace%1*60)).padStart(2,'0')+'"':'--:--');
 if(started){const e=Math.floor((now-runStart)/1000);txt(hud.t,String(Math.floor(e/60)).padStart(2,'0')+':'+String(e%60).padStart(2,'0'))}
 if(mapEl.classList.contains('on')){window.__mapProg(clamp(tCur,0,1));const [x,y]=window.__mapPt(tCur);mapMe.setAttribute('cx',x);mapMe.setAttribute('cy',y)}
 if(stop.st!==lastStage){lastStage=stop.st;document.querySelectorAll('#maplist [data-i]').forEach(el=>el.classList.toggle('cur',+el.dataset.st===stop.st))}
 const at0=started&&s<.35;if(at0!==lastAt0){lastAt0=at0;document.body.classList.toggle('at0',at0)}
 showSport(started&&stop.k==='sport'&&near?stop.s:null,stop.side);
 if(started)GANTRIES.forEach(([t],i)=>{if(i&&tCur>t&&!passed.has(i)){passed.add(i);cheer()}});
 if(started&&tCur>FINISH_T&&!finished){finished=true;confetti();cheer();whistle()}
 if(tCur<FINISH_T-.01)finished=false;
 if(S.ctx&&S.on&&now>cheerTill){let nr=0;GANTRIES.forEach(([t])=>{nr=Math.max(nr,1-Math.abs(tCur-t)/dT(60))});S.crowd.gain.setTargetAtTime((.05+clamp(nr,0,1)*.22)*(musicOk&&!music.paused?.35:1),S.ctx.currentTime,.4)}
 renderer.render(scene,cam);css.render(scene,cam);requestAnimationFrame(frame)}

function resize(){renderer.setSize(innerWidth,innerHeight);css.setSize(innerWidth,innerHeight);sizeScroll();layoutBoards()}
addEventListener('resize',resize);

/* ---------------- start ---------------- */
async function ready(){try{await Promise.race([Promise.all([document.fonts.load(`900 100px Archivo`),document.fonts.load(`600 20px "JetBrains Mono"`)]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
 sizeScroll();layoutBoards();requestAnimationFrame(frame);document.body.classList.add('ready');$('#go').disabled=false;$('#go .gt').textContent='Start the run'}
function start(sound){if(started)return;setSound(sound);document.body.classList.add('starting');scrollTo(0,0);
 const seq=[0,600,1200];seq.forEach((ms,i)=>setTimeout(()=>{const [l,g]=startLamps[i];l.material.color.setHex(0xff4d6d);g.material.opacity=.9;tone(440,.18,'square',.1)},ms));
 setTimeout(()=>{startLamps.forEach(([l,g])=>{l.material.color.setHex(0xf2c230);g.material.color.setHex(0xf2c230)});tone(880,.45,'square',.12);cheer();started=true;runStart=performance.now();document.body.classList.add('running');document.body.classList.remove('starting')},1800)}
$('#go').addEventListener('click',()=>start(true));
addEventListener('keydown',e=>{if(!started&&(e.key==='Enter')&&!document.body.classList.contains('dz-open'))start(true)});
const fade=document.createElement('div');fade.style.cssText='position:fixed;inset:0;z-index:18;background:#14021f;opacity:0;pointer-events:none;transition:opacity .22s ease';document.body.appendChild(fade);
let goBusy=false;
window.__go=i=>{if(!document.body.classList.contains('ready')||goBusy)return;
 if(!started){setSound(true);startLamps.forEach(([l,g])=>{l.material.color.setHex(0xf2c230);g.material.color.setHex(0xf2c230)});started=true;runStart=performance.now();document.body.classList.add('running');document.body.classList.remove('starting')}
 const cur=sNow();if(RM||Math.abs(i-cur)<=1.05){window.__jump(i);return}
 goBusy=true;fade.style.opacity='1';
 setTimeout(()=>{scrollTo({top:Math.round(i*unit),behavior:'instant'});snapNext=true;requestAnimationFrame(()=>requestAnimationFrame(()=>{fade.style.opacity='0';goBusy=false}))},230)};
window.__restart=()=>{passed.clear();finished=false;window.__jump(0)};
/* ---------------- one gesture = one stop ---------------- */
const freeZone=t=>t&&t.closest&&t.closest('#dossier,#map,#spMenu,#tabs,#sport,#mc,#nav');
const blocked=()=>document.body.classList.contains('dz-open')||document.body.classList.contains('mc-open')||$('#map').classList.contains('on');
const curStop=()=>Math.round(clamp(sNow(),0,N-1));
function stepBy(d){const base=(tgt!==null&&Math.abs(sNow()-tgt)>.02)?tgt:curStop();const t=clamp(base+d,0,N-1);if(t===base)return;window.__jump(t)}
window.__step=d=>{if(!started){if(d>0)window.__go(0);return}stepBy(d)};
let lastWheel=0,wAcc=0,gestureUsed=false;
addEventListener('wheel',e=>{if(freeZone(e.target)||blocked())return;e.preventDefault();if(!started)return;
 const now=performance.now(),gap=now-lastWheel;lastWheel=now;if(gap>160){gestureUsed=false;wAcc=0}
 wAcc+=e.deltaY*(e.deltaMode===1?33:e.deltaMode===2?innerHeight:1);
 if(gestureUsed||now<stepLock-300)return;if(Math.abs(wAcc)>=24){gestureUsed=true;wAcc=0;stepBy(Math.sign(e.deltaY))}},{passive:false});
let ty=null,tx=null;
addEventListener('touchstart',e=>{if(freeZone(e.target)||blocked()){ty=null;return}ty=e.touches[0].clientY;tx=e.touches[0].clientX},{passive:true});
addEventListener('touchmove',e=>{if(ty!==null&&!blocked())e.preventDefault()},{passive:false});
addEventListener('touchend',e=>{if(ty===null)return;const t=e.changedTouches[0],dy=ty-t.clientY,dx=tx-t.clientX;ty=null;if(!started)return;if(Math.abs(dy)>36&&Math.abs(dy)>Math.abs(dx)*1.2)stepBy(Math.sign(dy))},{passive:true});
addEventListener('keydown',e=>{if(!started||blocked()||e.target.closest&&e.target.closest('input,textarea,select,#spMenu'))return;
 const k=e.key;let d=0;if(k==='ArrowDown'||k==='PageDown'||(k===' '&&!e.shiftKey))d=1;else if(k==='ArrowUp'||k==='PageUp'||(k===' '&&e.shiftKey))d=-1;
 if(d){e.preventDefault();if(!e.repeat||performance.now()>stepLock-300)stepBy(d)}else if(k==='Home'){e.preventDefault();window.__jump(0)}else if(k==='End'){e.preventDefault();window.__jump(N-1)}});
let snapT=0;addEventListener('scroll',()=>{clearTimeout(snapT);snapT=setTimeout(()=>{if(!started||blocked())return;const s=sNow(),k=curStop();if(Math.abs(s-k)>.02&&s<N-1+.02)window.__jump(k)},220)},{passive:true});
ready();
