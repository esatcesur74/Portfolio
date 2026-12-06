/* eslint-disable */
// Handheld CESUR® terminal + card, plain three.js. Ported from the concept prototype.
import * as T from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * @param {HTMLElement} host
 * @param {{sans:string, mono:string}} fonts CSS font-family strings
 */
export function createTerminal(host, fonts) {
const SANS = fonts.sans, MONO = fonts.mono;
let W = host.clientWidth || 600, H = host.clientHeight || 660;
const r = new T.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
r.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));
r.setSize(W, H);
r.setClearColor(0x000000, 0);
r.toneMapping = T.NeutralToneMapping; r.outputColorSpace = T.SRGBColorSpace;
host.appendChild(r.domElement);
const sc=new T.Scene();const pm=new T.PMREMGenerator(r);sc.environment=pm.fromScene(new RoomEnvironment(),.04).texture;
const cam=new T.PerspectiveCamera(28,W/H,.1,100);cam.position.set(0,0,22);
const key=new T.DirectionalLight(0xffffff,1.6);key.position.set(-5,6,8);sc.add(key);
const rim=new T.DirectionalLight(0xffffff,1.2);rim.position.set(6,2,-3);sc.add(rim);

function rr(w,h,rad){const s=new T.Shape();s.moveTo(rad,0);s.lineTo(w-rad,0);s.quadraticCurveTo(w,0,w,rad);s.lineTo(w,h-rad);s.quadraticCurveTo(w,h,w-rad,h);s.lineTo(rad,h);s.quadraticCurveTo(0,h,0,h-rad);s.lineTo(0,rad);s.quadraticCurveTo(0,0,rad,0);return s}
function body(w,h,d,rad,bev,mat){const g=new T.ExtrudeGeometry(rr(w,h,rad),{depth:d,bevelEnabled:true,bevelSize:bev,bevelThickness:bev,bevelSegments:8,curveSegments:24});g.translate(-w/2,-h/2,-d/2);return new T.Mesh(g,mat)}

const dev=new T.Group();sc.add(dev);
const matte=new T.MeshPhysicalMaterial({color:0x151517,roughness:.55,metalness:.15,clearcoat:.3,clearcoatRoughness:.5});
const gloss=new T.MeshPhysicalMaterial({color:0x0a0a0b,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.05});
// main body
const b1=body(3.3,6.6,.32,.42,.16,matte);dev.add(b1);
// thicker grip at bottom (stepped)
const b2=body(3.3,1.6,.46,.42,.2,matte);b2.position.set(0,-2.55,-.12);dev.add(b2);
// back hump
const b3=body(2.6,5.4,.25,.6,.15,matte);b3.position.set(0,.2,-.35);dev.add(b3);
// glass front
const gl=body(3.08,5.55,.04,.3,.03,gloss);gl.position.set(0,.4,.36);dev.add(gl);
// screen texture
const sw=600,sh=1000;const c=document.createElement('canvas');c.width=sw;c.height=sh;const g=c.getContext('2d');
const cx=sw/2,cy=330;const Y='#ffc928';
const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function tapIcon(col,alpha=1){g.save();g.translate(cx-30,cy);g.strokeStyle=col;g.lineCap='round';g.shadowColor=col;g.shadowBlur=10;
 [[12,8],[28,8.5],[44,9],[60,9.5]].forEach(([rad,lw],i)=>{g.lineWidth=lw;g.globalAlpha=alpha*(1-i*.12);g.beginPath();g.arc(0,0,rad,-.95,.95);g.stroke()});g.restore();g.globalAlpha=1}
function hub(){let rg=g.createRadialGradient(cx,cy-20,10,cx,cy,82);rg.addColorStop(0,'#2a2c31');rg.addColorStop(1,'#0c0d0f');g.fillStyle=rg;g.beginPath();g.arc(cx,cy,82,0,7);g.fill();}
function bottom(l1,l2,l3,c3='#fff'){g.textAlign='center';g.fillStyle='#a9abb0';g.font='300 34px '+SANS+'';g.fillText(l1,cx,630);
 g.fillStyle='#fff';g.font='600 74px '+SANS+'';g.fillText(l2,cx,715);g.fillStyle=c3;g.font='400 40px '+SANS+'';g.fillText(l3,cx,785);}
function drawScreen(T0){g.clearRect(0,0,sw,sh);g.fillStyle='#1b1c1f';g.fillRect(0,0,sw,sh);
 if(T0<.95){ // idle / approaching: rings breathe
  const k=cl((T0-.4)/.5);[[250,.05],[200,.08],[150,.12],[105,.18]].forEach(([rad,o],i)=>{g.fillStyle=`rgba(255,255,255,${o+k*.06})`;g.beginPath();g.arc(cx,cy,rad*(1+k*.04*(4-i)),0,7);g.fill()});
  hub();g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.beginPath();g.arc(cx,cy,82,0,7);g.stroke();tapIcon('#fff');
  bottom('Total','1 Developer','Tap to hire');
 } else if(T0<1.55){ // NFC handshake: yellow waves
  const p=(T0-.95)/.6;
  for(let i=0;i<5;i++){const q=(p*1.6+i*.22)%1;g.strokeStyle=`rgba(255,201,40,${(1-q)*.85})`;g.lineWidth=10*(1-q)+2;g.beginPath();g.arc(cx,cy,90+q*200,0,7);g.stroke()}
  [[150,.10],[105,.16]].forEach(([rad,o])=>{g.fillStyle=`rgba(255,201,40,${o})`;g.beginPath();g.arc(cx,cy,rad,0,7);g.fill()});
  hub();g.strokeStyle=Y;g.lineWidth=3;g.beginPath();g.arc(cx,cy,82,0,7);g.stroke();tapIcon(Y);
  bottom('Reading card','1 Developer','Hold still…',Y);
 } else if(T0<2.45){ // processing
  const p=(T0-1.55)/.9;
  g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=10;g.beginPath();g.arc(cx,cy,110,0,7);g.stroke();
  const a0=-Math.PI/2+p*Math.PI*5;g.strokeStyle=Y;g.lineCap='round';g.shadowColor=Y;g.shadowBlur=16;g.beginPath();g.arc(cx,cy,110,a0,a0+1.4+p*2.2);g.stroke();g.shadowBlur=0;
  g.fillStyle='#fff';g.font='500 48px '+SANS+'';g.textAlign='center';g.fillText(Math.round(ease(p)*100)+'%',cx,cy+16);
  const steps=['READING CARD','VERIFYING SKILLS','CHECKING PORTFOLIO','CONFIRMING HIRE'];const si=Math.min(3,Math.floor(p*4));
  g.textAlign='left';g.font='24px '+MONO+'';
  steps.forEach((st,i)=>{const y=560+i*44;g.fillStyle=i<si?'#6d6e72':i==si?Y:'#3a3b3f';g.fillText((i<si?'✓ ':i==si?'› ':'  ')+st,110,y)});
  g.fillStyle='#2a2b2f';g.fillRect(110,770,380,4);g.fillStyle=Y;g.fillRect(110,770,380*ease(p),4);
  g.textAlign='center';g.fillStyle='#6d6e72';g.font='22px '+MONO+'';g.fillText('PROCESSING · DO NOT REMOVE',cx,880);
 } else { // approved
  const p=cl((T0-2.45)/.5);const fl=Math.max(0,1-(T0-2.45)/.35);
  if(fl>0){g.fillStyle=`rgba(255,201,40,${fl*.35})`;g.fillRect(0,0,sw,sh)}
  [[250,.06],[200,.10],[150,.16]].forEach(([rad,o])=>{g.fillStyle=`rgba(255,201,40,${o*p})`;g.beginPath();g.arc(cx,cy,rad*(.9+.1*ease(p)),0,7);g.fill()});
  g.fillStyle=Y;g.beginPath();g.arc(cx,cy,100,0,7);g.fill();
  g.strokeStyle='#111';g.lineWidth=14;g.lineCap='round';g.lineJoin='round';
  const tp=cl(p*1.6);const P=[[cx-42,cy+2],[cx-12,cy+32],[cx+46,cy-30]];g.beginPath();g.moveTo(...P[0]);
  if(tp<.4){const q=tp/.4;g.lineTo(P[0][0]+(P[1][0]-P[0][0])*q,P[0][1]+(P[1][1]-P[0][1])*q)}else{g.lineTo(...P[1]);const q=(tp-.4)/.6;g.lineTo(P[1][0]+(P[2][0]-P[1][0])*q,P[1][1]+(P[2][1]-P[1][1])*q)}g.stroke();
  bottom('Approved','1 Developer','Welcome aboard',Y);
  g.fillStyle='#6d6e72';g.font='22px '+MONO+'';g.fillText('AUTH 0042 · ••3705 · 21:54',cx,880);
 }
 if(T0<.95){g.fillStyle='#6d6e72';g.font='22px '+MONO+'';g.textAlign='center';g.fillText('CESUR® · ESAT CESUR',cx,900)}
}
drawScreen(0);
const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.repeat.set(1/2.82,1/5.1);
const scrG=new T.ShapeGeometry(rr(2.82,5.1,.16),24);scrG.translate(-1.41,-2.55,0);
const scr=new T.Mesh(scrG,new T.MeshBasicMaterial({map:tex,toneMapped:false}));scr.position.set(0,.45,.44);dev.add(scr);
// glass sheen
const sh2=new T.Mesh(scrG.clone(),new T.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.05,roughness:.05,clearcoat:1}));sh2.position.set(0,.45,.415);
// logo on chin
const lc=document.createElement('canvas');lc.width=512;lc.height=128;const lg=lc.getContext('2d');lg.fillStyle='#55565a';lg.font='600 64px '+SANS+'';lg.textAlign='center';lg.fillText('CESUR®',300,86);lg.strokeStyle='#55565a';lg.lineWidth=6;lg.lineCap='round';[0,14,28].forEach(o=>{lg.beginPath();lg.arc(110,64,8+o,-.9,.9);lg.stroke()});
const lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;
const logo=new T.Mesh(new T.PlaneGeometry(1.2,.3),new T.MeshBasicMaterial({map:lt,transparent:true}));logo.position.set(0,-2.82,.42);dev.add(logo);
// side buttons
[[1.2,.6],[-.2,.9]].forEach(([y,l])=>{const bt=body(.06,l,.12,.03,.03,matte);bt.position.set(1.83,y,0);dev.add(bt)});
dev.rotation.set(-.32,.42,.16);dev.position.set(.7,-.6,0);

// card
const cw=1024,ch=646;const cc=document.createElement('canvas');cc.width=cw;cc.height=ch;const k=cc.getContext('2d');
let gr=k.createLinearGradient(0,0,cw,ch);gr.addColorStop(0,'#16294f');gr.addColorStop(1,'#08132b');k.fillStyle=gr;k.fillRect(0,0,cw,ch);
k.filter='blur(100px)';k.fillStyle='rgba(255,200,40,.30)';k.beginPath();k.arc(930,80,230,0,7);k.fill();k.filter='none';
k.strokeStyle='rgba(255,255,255,.05)';k.lineWidth=3;k.font='200 820px '+SANS+'';k.strokeText('C',520,760);
const id=k.getImageData(0,0,cw,ch);for(let i=0;i<id.data.length;i+=4){const n=(Math.random()-.5)*16;id.data[i]+=n;id.data[i+1]+=n;id.data[i+2]+=n}k.putImageData(id,0,0);
k.fillStyle='#ffc928';k.fillRect(0,ch-14,cw,14);
gr=k.createLinearGradient(64,200,176,286);gr.addColorStop(0,'#f6e08a');gr.addColorStop(.5,'#c9a43c');gr.addColorStop(1,'#f0d576');k.fillStyle=gr;k.beginPath();k.roundRect(64,200,112,86,16);k.fill();
k.strokeStyle='#8f7228';k.lineWidth=2;k.beginPath();k.moveTo(64,243);k.lineTo(176,243);k.moveTo(102,200);k.lineTo(102,286);k.moveTo(138,200);k.lineTo(138,286);k.stroke();
k.strokeStyle='#ffc928';k.lineWidth=5;k.lineCap='round';[0,13,26].forEach(o=>{k.beginPath();k.arc(212,243,16+o,-.9,.9);k.stroke()});
k.fillStyle='#ffc928';k.font='600 46px '+SANS+'';k.fillText('CESUR®',64,104);
k.fillStyle='#f3efe4';k.font='22px '+MONO+'';k.textAlign='right';k.fillText('HIRE',960,98);k.textAlign='left';
k.font='500 30px '+MONO+'';k.fillText('ESAT CESUR',64,570);k.textAlign='right';k.fillStyle='#9fb0d0';k.fillText('•••• 3705',960,570);k.textAlign='left';
const ct=new T.CanvasTexture(cc);ct.colorSpace=T.SRGBColorSpace;ct.anisotropy=8;
const CW=3.6,CH=2.27;ct.repeat.set(1/CW,1/CH);
const cg=new T.ExtrudeGeometry(rr(CW,CH,.16),{depth:.025,bevelEnabled:true,bevelSize:.008,bevelThickness:.008,bevelSegments:2,curveSegments:16});cg.translate(-CW/2,-CH/2,0);
const card=new T.Mesh(cg,[new T.MeshPhysicalMaterial({map:ct,roughness:.7,metalness:0,clearcoat:.15,clearcoatRoughness:.6,envMapIntensity:.55}),new T.MeshStandardMaterial({color:0x0e1a36,roughness:.5})]);
card.position.set(-1.25,2.9,1.6);card.rotation.set(-.18,.32,.08);sc.add(card);

const glowC=document.createElement('canvas');glowC.width=glowC.height=256;{const q=glowC.getContext('2d');const rg=q.createRadialGradient(128,128,0,128,128,128);rg.addColorStop(0,'rgba(255,210,60,.9)');rg.addColorStop(1,'rgba(255,210,60,0)');q.fillStyle=rg;q.fillRect(0,0,256,256)}
const glow=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(glowC),blending:T.AdditiveBlending,transparent:true,depthWrite:false,opacity:0}));sc.add(glow);
dev.updateMatrixWorld(true);
const restP=card.position.clone(),restQ=card.quaternion.clone();
const startP=card.position.clone(),startQ=card.quaternion.clone();
const ct0=new T.Object3D();dev.add(ct0);ct0.position.set(-.1,2.25,1.0);ct0.rotation.set(0,0,.06);dev.updateMatrixWorld(true);
const contP=new T.Vector3(),contQ=new T.Quaternion();ct0.getWorldPosition(contP);ct0.getWorldQuaternion(contQ);
const devP0=dev.position.clone();const baseRot=dev.rotation.clone();let tiltX=0,tiltY=0;
const back=(x)=>{const c1=1.7,c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)};
const go=(t)=>{
 let P=new T.Vector3(),Q=new T.Quaternion();
 if(t<.95){const p=cl((t-.2)/.75);const e=back(ease(p)*.5+p*.5);P.lerpVectors(startP,contP,e);Q.slerpQuaternions(startQ,contQ,Math.min(1,e))}
 else if(t<1.5){P.copy(contP);Q.copy(contQ)}
 else{const p=ease(cl((t-1.5)/.6));P.lerpVectors(contP,restP,p);Q.slerpQuaternions(contQ,restQ,p)}
 card.position.copy(P);card.quaternion.copy(Q);
 const hit=t-.95;dev.position.copy(devP0);
 const gp=(t>.95&&t<1.6)?Math.sin(cl((t-.95)/.65)*Math.PI):(t>2.45&&t<2.9?Math.sin(cl((t-2.45)/.45)*Math.PI)*.8:0);
 glow.material.opacity=gp*.55;glow.position.copy(contP).add(new T.Vector3(0,0,-.3));glow.scale.setScalar(2+gp*2);
 dev.rotation.set(baseRot.x+tiltY*.12,baseRot.y+tiltX*.18,baseRot.z);
 drawScreen(t);tex.needsUpdate=true;r.render(sc,cam);};
function resize(){W=host.clientWidth;H=host.clientHeight;if(!W||!H)return;r.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();}
cam.aspect=W/H;cam.updateProjectionMatrix();
go(0);
return { go, tilt(x,y){tiltX=x;tiltY=y;}, resize, render: () => r.render(sc, cam), dispose(){ r.dispose(); pm.dispose(); r.domElement.remove(); } };
}
