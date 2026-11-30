const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const D=JSON.parse(fs.readFileSync('data.json'));const FPS=30,DUR=16,N=FPS*DUR;
const OUT=process.argv[2]||'frames';const ONLY=process.argv[3]?process.argv[3].split(',').map(Number):null;
fs.mkdirSync(OUT,{recursive:true});const TC=path.resolve('../tiles');
const S=D.S;
const cl=x=>Math.max(0,Math.min(1,x)),sine=t=>-(Math.cos(Math.PI*cl(t))-1)/2,cubic=t=>{t=cl(t);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2};
const lerp=(a,b,t)=>a+(b-a)*t,lerpC=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)];
function uin(za,zb,z){return (1-Math.pow(2,-(z-za)))/(1-Math.pow(2,-(zb-za)));}
function zoomMove(A,B,t){const z=lerp(A.zoom,B.zoom,t);let u=t;
  if(B.zoom-A.zoom>0.05)u=uin(A.zoom,B.zoom,z); else if(A.zoom-B.zoom>0.05)u=1-uin(B.zoom,A.zoom,lerp(B.zoom,A.zoom,1-t));
  return {center:lerpC(A.center,B.center,cl(u)),zoom:z,pitch:lerp(A.pitch,B.pitch,t),bearing:lerp(A.bearing,B.bearing,t)};}
const K0={center:[77.215,28.615],zoom:10.55,pitch:0,bearing:0},K1={center:[77.36,28.612],zoom:11.0,pitch:8,bearing:0},
 K2={center:S,zoom:16.4,pitch:32,bearing:-12},K3={center:[77.4415,28.6180],zoom:14.1,pitch:45,bearing:0},
 K3b={center:[77.4418,28.6176],zoom:14.0,pitch:45,bearing:-6},K4={center:S,zoom:16.55,pitch:45,bearing:-10},K5={center:S,zoom:16.75,pitch:47,bearing:24};
function cam(t){
 if(t<3)return zoomMove(K0,K1,sine(t/3));
 if(t<5)return zoomMove(K1,K2,cubic((t-3)/2));
 if(t<5.8)return zoomMove(K2,K3,sine((t-5)/0.8));
 if(t<13)return zoomMove(K3,K3b,(t-5.8)/7.2);
 if(t<14.4)return zoomMove(K3b,K4,cubic((t-13)/1.4));
 if(t<15.5)return zoomMove(K4,K5,0.5*(t-14.4)/1.1+0.5*sine((t-14.4)/1.1));
 return K5;}
function partial(c,f){if(f<=0)return null;if(f>=1)return c;let L=[0];for(let i=1;i<c.length;i++)L.push(L[i-1]+Math.hypot(c[i][0]-c[i-1][0],(c[i][1]-c[i-1][1])));
 const tgt=L[L.length-1]*f,o=[c[0]];for(let i=1;i<c.length;i++){if(L[i]<=tgt)o.push(c[i]);else{const r=(tgt-L[i-1])/(L[i]-L[i-1]);o.push([lerp(c[i-1][0],c[i][0],r),lerp(c[i-1][1],c[i][1],r)]);break;}}return o;}
const LT=D.L.map((l,i)=>5.8+1.5*i);
function state(t){
 const st={cam:cam(t),S,routes:[],lpins:[]};
 const ring=D.poly.concat([D.poly[0]]);st.bound=partial(ring,cubic((t-3.9)/1.0));
 if(t>=4.3){const a=cl((t-4.3)/0.45);st.spin={s:0.95,off:[0,lerp(-50,0,cubic(a))],o:a};
   const ph=((t-4.3)%1.3)/1.3;st.pulse={r:lerp(8,46,ph),o:0.38*(1-ph),so:0.9*(1-ph)};}
 D.L.forEach((l,i)=>{const t0=LT[i];if(t<t0)return;const r=partial(l.coords,sine((t-t0)/1.0));if(r&&r.length>1)st.routes.push(r);
   if(t>=t0+0.9){const a=cl((t-t0-0.9)/0.4);const b=a<1?Math.sin(a*Math.PI)*0.12:0;st.lpins.push({pt:l.pt,img:l.style=='dashed'?'pinD':'pin',s:0.78+b*0.5,off:[0,lerp(-45,0,cubic(a))],o:a});}});
 return st;}
(async()=>{
 const br=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const pg=await br.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
 pg.on('console',m=>{if(m.type()=='error')console.log('page:',m.text())});
 await pg.route(/arcgisonline/,async r=>{const m=r.request().url().match(/tile\/(\d+)\/(\d+)\/(\d+)/);const f=`${TC}/${m[1]}_${m[3]}_${m[2]}.jpg`;
   if(!fs.existsSync(f)){for(let k=0;k<4;k++){try{const res=await fetch(r.request().url(),{headers:{'User-Agent':'generic-map-client/1.0'}});if(res.ok){fs.writeFileSync(f,Buffer.from(await res.arrayBuffer()));break;}if(res.status==404){return r.fulfill({status:404});}}catch(e){await new Promise(z=>setTimeout(z,800));}}}
   if(!fs.existsSync(f))return r.fulfill({status:404});r.fulfill({status:200,contentType:'image/jpeg',body:fs.readFileSync(f)});});
 await pg.goto('file://'+path.resolve('page.html'));await pg.waitForFunction('window.ready',null,{timeout:60000});
 const frames=ONLY||[...Array(N).keys()];const t0=Date.now();
 for(const f of frames){const t=f/FPS;await pg.evaluate(s=>window.setFrame(s),state(t));
   await pg.screenshot({path:`${OUT}/f${String(f).padStart(4,'0')}.png`});
   if(f%30==0)console.log('frame',f,((Date.now()-t0)/1000).toFixed(0)+'s');}
 await br.close();})();
