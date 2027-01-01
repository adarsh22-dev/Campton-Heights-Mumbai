{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=n=>Number(n).toLocaleString('en-US'),cash=n=>n>=1e7?'₹'+(n/1e7).toFixed(2)+'\u00a0Cr':'₹'+(n/1e5).toFixed(2)+'\u00a0Lakh';
const by=Object.fromEntries(FLOORS.map(f=>[f.floor,f])),N=FLOORS.length;
const left=f=>f.available?`${f.available} of ${f.homes} available`:'Sold out';

/* Tower position comes from BUILDING in floors.js: every floor has its own measured height */
const sl=BUILDING.slabs,IMG={w:BUILDING.width,h:BUILDING.height,x:BUILDING.left,r:BUILDING.right,top:sl[0],bottom:sl[N]};
const yOf=f=>sl[N-f],hOf=f=>sl[N-f+1]-sl[N-f],mid=f=>yOf(f)+hOf(f)/2;
$('eve').src=BUILDING.evening;$('pic').style.setProperty('--lit',`url("${new URL(BUILDING.lit,document.baseURI).href}")`);
document.title=PROJECT.name+', '+PROJECT.location;document.querySelector('h1').textContent=document.querySelector('nav a').textContent=PROJECT.name;
document.documentElement.classList.toggle('real',!PROJECT.sampleData);
$('facts').innerHTML=[['Location',PROJECT.location],['Builder',PROJECT.builder],['Possession',PROJECT.possession]].filter(a=>a[1]).map(a=>`<div><dt>${a[0]}</dt><dd>${esc(a[1])}</dd></div>`).join('');
let cur=0,S={s:1,x:0,y:0};

for(const f of FLOORS){
  const d=document.createElement('div');d.className='fl';d.id='fl'+f.floor;
  const y=yOf(f.floor),t=hOf(f.floor),w=IMG.r-IMG.x,pc=(v,m)=>v/m*100+'%';
  const glow=l=>`<b style="left:${pc(l,IMG.w)};top:${pc(y+t*.25,IMG.h)};width:${pc(w*.38,IMG.w)};height:${pc(t*.6,IMG.h)}"></b>`;
  d.innerHTML=glow(IMG.x+w*.035)+glow(IMG.r-w*.415)+`<i style="clip-path:inset(${pc(y,IMG.h)} ${pc(IMG.w-IMG.r,IMG.w)} ${pc(IMG.h-y-t,IMG.h)} ${pc(IMG.x,IMG.w)})"></i>`;
  $('pic').insertBefore(d,$('hit'));
}
$('hit').style.cssText=`left:${IMG.x/IMG.w*100}%;top:${IMG.top/IMG.h*100}%;width:${(IMG.r-IMG.x)/IMG.w*100}%;height:${(IMG.bottom-IMG.top)/IMG.h*100}%`;

function place(){
  const W=$('stage').clientWidth,H=$('stage').clientHeight,s=Math.max(W/IMG.w,H/IMG.h),clamp=(v,m)=>Math.max(0,Math.min(m,v));
  const want=innerWidth<600?(IMG.x+IMG.r)/2*s-W/2:IMG.r*s+350-W;
  S={s,x:clamp(want,IMG.w*s-W),y:clamp(16*s,IMG.h*s-H)};
  Object.assign($('pic').style,{width:IMG.w*s+'px',height:IMG.h*s+'px',left:-S.x+'px',top:-S.y+'px'});
  $('hero').style.setProperty('--tl',IMG.x*s-S.x+'px');
  card();
}
function card(){
  const t=$('stage').offsetTop,H=$('stage').clientHeight,right=IMG.r*S.s-S.x,y=mid(cur)*S.s-S.y,h=$('card').offsetHeight;
  if(innerWidth>=600){$('card').style.left=Math.min(right+34,innerWidth-$('card').offsetWidth-14)+'px';$('card').style.top=t+Math.max(t?14:78,Math.min(H-h-18,y-h/2))+'px'}
  Object.assign($('lead').style,{left:right-6+'px',width:'40px',top:y-1+'px'});
}
function pick(n){
  n=Math.max(1,Math.min(N,n));if(n===cur)return;
  $('fl'+cur)?.classList.remove('on');cur=n;$('fl'+n).classList.add('on');
  const f=by[n];
  $('cf').textContent='Floor '+n;
  $('cb').innerHTML=`<div class="pop"><p class="t">${esc(f.type)}</p><dl><div><dt>Total floor size</dt><dd>${num(f.floorSize)} sq ft</dd></div><div><dt>Each home</dt><dd>${num(f.homeSize)} sq ft</dd></div><div><dt>Homes</dt><dd>${left(f)}</dd></div></dl><p class="p"><span>${f.homes>1?'Price per home from':'Price'}</span>${cash(f.price)}</p></div>`;
  $('tf').textContent='Floor '+n;$('tt').textContent=`${f.type}, ${num(f.homeSize)} sq ft, ${cash(f.price)}`;
  for(const i of['dn','tdn'])$(i).disabled=n===1;for(const i of['up','tup'])$(i).disabled=n===N;
  $('hit').setAttribute('aria-valuenow',n);$('hit').setAttribute('aria-valuetext',`Floor ${n}, ${f.type}, ${left(f)}`);
  ask();card();
}
const at=e=>{const r=$('hit').getBoundingClientRect();const y=IMG.top+(e.clientY-r.top)/r.height*(IMG.bottom-IMG.top);let i=0;while(i<N-1&&y>=sl[i+1])i++;return N-i};
$('hit').onpointermove=e=>{if(e.pointerType==='mouse'&&!$('tour').open)pick(at(e))};
let tapped=0; /* touch: first tap lights the floor, second tap on it opens the room */
$('hit').onclick=e=>{const n=at(e),again=tapped===n;pick(n);tapped=n;if(e.pointerType!=='touch'||again)enter()};
$('hit').onkeydown=e=>{const d={ArrowUp:1,ArrowRight:1,ArrowDown:-1,ArrowLeft:-1,PageUp:5,PageDown:-5}[e.key];if(d){e.preventDefault();pick(cur+d)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();enter()}};
for(const[i,d]of[['up',1],['dn',-1],['tup',1],['tdn',-1]])$(i).onclick=()=>{pick(cur+d);tapped=cur;if(i[0]==='t')load()};
$('go').onclick=()=>enter();

/* Homes, floor list, enquiry */
const kinds=[...new Set(FLOORS.map(f=>f.type))].reverse();
$('types').innerHTML=kinds.map(k=>{const a=FLOORS.filter(f=>f.type===k),n=a.map(f=>f.floor),lo=Math.min(...n),hi=Math.max(...n);
  return`<article><h3>${esc(k)}</h3><b>${num(a[0].homeSize)}</b><p>sq ft, ${lo===hi?'floor '+lo:`floors ${lo} to ${hi}`}<br>From ${cash(Math.min(...a.map(f=>f.price)))}</p><button data-f="${lo}">See floor ${lo}</button></article>`}).join('');
const show=n=>{pick(n);$('hero').scrollIntoView({behavior:calm?'auto':'smooth'})};
$('types').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.f)};
let fil='Available';
function list(){
  $('fil').innerHTML=['Available','All floors',...kinds].map(k=>`<button aria-pressed="${k===fil}">${esc(k)}</button>`).join('');
  $('list').innerHTML=FLOORS.filter(f=>fil==='All floors'||(fil==='Available'?f.available:f.type===fil)).map(f=>`<button data-f="${f.floor}" class="${f.available?'':'no'}"><b>${f.floor}</b><span>${esc(f.type)}</span><span>${cash(f.price)}</span><i>${num(f.homeSize)} sq ft, ${left(f).toLowerCase()}</i></button>`).join('');
}
$('fil').onclick=e=>{const b=e.target.closest('button');if(b){fil=b.textContent;list();[...$('fil').children].find(x=>x.textContent===fil).focus()}};
$('list').onclick=e=>{const b=e.target.closest('button');if(b)show(+b.dataset.f)};
function ask(){
  const f=by[cur],m=`Hello, I am interested in floor ${cur} of ${PROJECT.name}, ${PROJECT.location} (${f.type}, ${num(f.homeSize)} sq ft). Please share the floor plan and payment plan.`;
  $('msg').textContent=m;
  const wa=String(PROJECT.whatsapp).replace(/\D/g,'');
  $('acts').innerHTML=(wa?`<a class="btn gold" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${encodeURIComponent(m)}">Send on WhatsApp</a>`:'')+`<button class="btn ${wa?'':'gold'}" id="cp">Copy message</button>`+(PROJECT.phone?`<a class="btn" href="tel:${esc(PROJECT.phone)}">${esc(PROJECT.phone)}</a>`:'')+(PROJECT.email?`<a class="btn" href="mailto:${esc(PROJECT.email)}">${esc(PROJECT.email)}</a>`:'');
  $('cp').onclick=async()=>{try{await navigator.clipboard.writeText(m);$('cp').textContent='Copied'}catch{getSelection().selectAllChildren($('msg'));$('cp').textContent='Selected, press copy'}};
}
$('fn').textContent=`${PROJECT.name}, ${PROJECT.location}. By ${PROJECT.builder}.`;$('permit').textContent=`MahaRERA registration number: ${PROJECT.permit||'N/A'}`;

/* 360 view: each screen pixel is a ray looked up in the 2:1 panorama */
const START=.11; /* first look: straight at the skyline, in radians from the centre of the panorama */
let yaw=0,pit=0,fov=68,vy=0,touched=false,down=null,gl=null,U={},raf=0,t0=0,ready='',flat=false;
const view=$('view'),cv=document.createElement('canvas');
function initGL(){
  gl=cv.getContext('webgl',{antialias:false});if(!gl)return false;
  const sh=(t,c)=>{const o=gl.createShader(t);gl.shaderSource(o,c);gl.compileShader(o);return o},p=gl.createProgram();
  gl.attachShader(p,sh(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 v;void main(){v=a;gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(p,sh(gl.FRAGMENT_SHADER,`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 k;uniform float y,p;
  void main(){vec3 d=normalize(vec3(v*k,1.));float c=cos(p),s=sin(p);d=vec3(d.x,d.y*c+d.z*s,d.z*c-d.y*s);
  gl_FragColor=texture2D(t,vec2(fract(.5+(atan(d.x,d.z)+y)/6.2831853),.5-asin(clamp(d.y,-1.,1.))/3.1415927));}`));
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))return false;gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(p,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(p,'a'),2,gl.FLOAT,false,0,0);
  for(const n of['k','y','p'])U[n]=gl.getUniformLocation(p,n);
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b);
  view.append(cv);return true;
}
function goFlat(src){flat=true;cv.remove();view.style.backgroundImage=`url("${src}")`;view.style.backgroundSize='auto 150%'}
/* Opened by double-click (file://), browsers block picture files in WebGL, so an embedded copy is used there */
const local=()=>new Promise(r=>{if(location.protocol!=='file:'||window.LOCAL_PANO)return r();const s=document.createElement('script');s.src='images/interior-360-local.js';s.onload=s.onerror=r;document.head.append(s)});
async function load(){
  const src=by[cur].interior;if(src===ready)return;ready=src;$('tip').textContent='Loading the room';await local();
  const im=new Image();
  im.onload=()=>{if(src!==ready)return;$('tip').textContent='Drag to look around';try{if(!gl&&!initGL())throw 0;const m=gl.getParameter(gl.MAX_TEXTURE_SIZE);let t=im;if(im.width>m){t=document.createElement('canvas');t.width=m;t.height=m/2;t.getContext('2d').drawImage(im,0,0,m,m/2)}
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,t)}catch{goFlat(src)}};
  im.onerror=()=>{ready='';$('tip').textContent='The interior picture could not load'};
  im.src=location.protocol==='file:'&&window.LOCAL_PANO&&src==='images/interior-360.jpg'?window.LOCAL_PANO:src;
}
function frame(){
  raf=requestAnimationFrame(frame);
  if(!down){yaw+=vy;vy*=.94;if(!touched&&!calm)yaw=START+.1*Math.sin((performance.now()-t0)/5200)}
  const W=view.clientWidth,H=view.clientHeight,lim=Math.max(0,(58-fov/2)*Math.PI/180);pit=Math.max(-lim,Math.min(lim,pit));
  if(flat){view.style.backgroundPosition=`${W/2-(.5+yaw/6.2832)*3*H}px ${50-pit*60}%`;return}
  if(!gl)return;
  const q=Math.min(devicePixelRatio||1,2),w=Math.round(W*q),h=Math.round(H*q);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;gl.viewport(0,0,w,h)}
  const k=Math.tan(fov*Math.PI/360);gl.uniform2f(U.k,k*W/H,k);gl.uniform1f(U.y,yaw);gl.uniform1f(U.p,pit);gl.drawArrays(gl.TRIANGLES,0,3);
}
function enter(){
  if($('tour').open)return;
  $('pic').style.setProperty('--ox',(IMG.x+IMG.r)/2/IMG.w*100+'%');$('pic').style.setProperty('--oy',mid(cur)/IMG.h*100+'%');
  $('pic').classList.add('in');pit=vy=0;yaw=START;t0=performance.now()+380;touched=false;fov=innerWidth<600?80:74;$('tip').style.opacity=1;load();
  setTimeout(()=>{$('tour').showModal();view.focus({preventScroll:true});cancelAnimationFrame(raf);frame();requestAnimationFrame(()=>$('tour').classList.add('show'))},calm?0:380);
}
$('shut').onclick=()=>$('tour').close();
$('tour').addEventListener('close',()=>{pts.clear();down=null;cancelAnimationFrame(raf);$('tour').classList.remove('show');$('pic').classList.remove('in')});
const used=()=>{touched=true;$('tip').style.opacity=0},zoom=d=>{used();fov=Math.max(48,Math.min(85,fov+d))};
const pts=new Map();let gap=0;const span=()=>{const[a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
view.onpointerdown=e=>{view.setPointerCapture(e.pointerId);pts.set(e.pointerId,{x:e.clientX,y:e.clientY});down={x:e.clientX,y:e.clientY};if(pts.size===2)gap=span();vy=0;used()};
view.onpointermove=e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pts.size===2){const g=span();if(gap&&g)zoom((gap/g-1)*fov);gap=g;vy=0;return}
  const r=fov*Math.PI/180/view.clientHeight,dx=e.clientX-down.x;yaw-=dx*r;pit+=(e.clientY-down.y)*r;vy=-dx*r*.7;down={x:e.clientX,y:e.clientY}};
view.onpointerup=view.onpointercancel=e=>{pts.delete(e.pointerId);if(pts.size){const[p]=pts.values();down={...p};vy=0}else{down=null;if(calm)vy=0}};
view.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.sign(e.deltaY)*3)},{passive:false});
view.onkeydown=e=>{const a={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(a){e.preventDefault();used();yaw+=a[0];pit+=a[1]}else if(e.key==='+'||e.key==='=')zoom(-7);else if(e.key==='-')zoom(7)};
$('zi').onclick=()=>zoom(-7);$('zo').onclick=()=>zoom(7);

list();pick(28);place();
const ro=new ResizeObserver(place);ro.observe($('stage'));document.fonts?.ready.then(place);
}
