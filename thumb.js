// Tạo ảnh bìa TikTok (mục 4). Xử lý ảnh ngay trên máy, không gửi ảnh đi đâu.
(function(){
const W=1080,H=1440;
const ON_GH=/github\.io$/.test(location.hostname);
const CDN='https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/';
let img=null,mask=null,ox=0,oy=0,seg=null,segP=null,segCb=null,dlns=null,el={};
try{window.claude?.use?.('downloads').then(d=>{dlns=d}).catch(()=>{})}catch(e){}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const noEmoji=s=>String(s||'').replace(/[\u{1F000}-\u{1FFFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,'').replace(/\s+/g,' ').trim();
const titleCase=s=>String(s||'').toLowerCase().split(/\s+/).map(w=>/^hcmc$/i.test(w)?'HCMC':w.charAt(0).toUpperCase()+w.slice(1)).join(' ');

function loadScript(src){return new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=()=>rej(new Error('load '+src));document.head.appendChild(s)})}
async function getSeg(){
  if(seg) return seg;
  if(!segP) segP=(async()=>{
    if(!window.SelfieSegmentation){
      if(ON_GH) await loadScript(CDN+'selfie_segmentation.js');
      else {await loadScript('segmodels.js');await loadScript('selfie_segmentation.js')}
    }
    const S=new window.SelfieSegmentation({locateFile:f=>ON_GH?CDN+f:(window.__segLocate?window.__segLocate(f):f)});
    S.setOptions({modelSelection:0,selfieMode:false});
    S.onResults(r=>{if(segCb)segCb(r)});
    await S.initialize();seg=S;return S})().catch(e=>{segP=null;throw e});
  return segP;
}
async function makeMask(im){
  const s=await getSeg();
  const sc=Math.min(1,1280/Math.max(im.width,im.height));
  const c=mk(Math.round(im.width*sc),Math.round(im.height*sc));c.getContext('2d').drawImage(im,0,0,c.width,c.height);
  const r=await new Promise((res,rej)=>{segCb=res;s.send({image:c}).catch(rej)});
  const sm=r.segmentationMask,sk=Math.min(1,320/Math.max(c.width,c.height)),mw=Math.round(c.width*sk),mh=Math.round(c.height*sk);
  const lo=mk(mw,mh),lg=lo.getContext('2d');lg.imageSmoothingQuality='high';lg.drawImage(sm,0,0,mw,mh);
  const id=lg.getImageData(0,0,mw,mh),d=id.data;
  for(let i=0;i<d.length;i+=4){let a=(d[i+3]/255-0.35)/0.5;a=a<0?0:a>1?1:a;a=a*a*(3-2*a);d[i]=d[i+1]=d[i+2]=255;d[i+3]=a*255}
  lg.putImageData(id,0,0);
  const out=mk(c.width,c.height),o=out.getContext('2d');o.imageSmoothingQuality='high';
  const mid=mk(mw*2,mh*2),m2=mid.getContext('2d');m2.imageSmoothingQuality='high';m2.drawImage(lo,0,0,mid.width,mid.height);
  o.drawImage(mid,0,0,c.width,c.height);
  return out;
}
const ASSET={};['cat','stars','caticon'].forEach(k=>{const i=new Image();i.onload=()=>{ASSET[k]=i;draw()};i.src='tb_'+k+'.png';});
const CATXY=[76,0];
let style=1;
function place(){
  const z=+el.zoom.value/100;const s=Math.max(W/img.width,H/img.height)*z;const w=img.width*s,h=img.height*s;
  return {x:(W-w)/2+ox,y:H-h+oy+(+el.posy.value/100)*H,w,h};
}
function cover(){const s=Math.max(W/img.width,H/img.height);const w=img.width*s,h=img.height*s;return {x:(W-w)/2,y:(H-h)/2,w,h}}
function blurred(src,r,k){
  let c=mk(W,H),g=c.getContext('2d');g.drawImage(src,r.x,r.y,r.w,r.h);
  for(const d of k){const t=mk(Math.max(2,Math.round(c.width/d)),Math.max(2,Math.round(c.height/d)));const tg=t.getContext('2d');tg.imageSmoothingQuality='high';tg.drawImage(c,0,0,t.width,t.height);c=t}
  const out=mk(W,H),og=out.getContext('2d');og.imageSmoothingQuality='high';og.drawImage(c,0,0,W,H);return out;
}
function draw(){
  const cv=el.cv;if(!cv)return;const ctx=cv.getContext('2d');
  const F=(w,s)=>`${w} ${s}px 'Be Vietnam Pro',sans-serif`;
  const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()};
  const fit=(t,max,maxW,w=800)=>{let s=max;ctx.font=F(w,s);while(ctx.measureText(t).width>maxW&&s>24){s-=2;ctx.font=F(w,s)}return s};
  const spark=(x,y,s)=>{ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.2,y-s*.2);ctx.lineTo(x+s,y);ctx.lineTo(x+s*.2,y+s*.2);ctx.lineTo(x,y+s);ctx.lineTo(x-s*.2,y+s*.2);ctx.lineTo(x-s,y);ctx.lineTo(x-s*.2,y-s*.2);ctx.closePath();ctx.fill()};
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';ctx.shadowBlur=0;
  // nền trời đêm
  let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0c2864');g.addColorStop(1,'#051028');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(img){ctx.globalAlpha=.2;ctx.drawImage(blurred(img,cover(),[5,4,3]),0,0);ctx.globalAlpha=1}
  if(ASSET.stars)ctx.drawImage(ASSET.stars,0,0);
  if(ASSET.cat)ctx.drawImage(ASSET.cat,CATXY[0],CATXY[1]);
  // người (đứng trước mèo)
  if(img&&mask){
    const r=place();const mc=mk(W,H);mc.getContext('2d').drawImage(mask,r.x,r.y,r.w,r.h);
    const glc=mk(W,H),gg=glc.getContext('2d');gg.drawImage(blurred(mc,{x:0,y:0,w:W,h:H},[10,4,3]),0,0);gg.globalCompositeOperation='source-in';gg.fillStyle='#78beff';gg.fillRect(0,0,W,H);
    ctx.globalAlpha=.25;ctx.globalCompositeOperation='screen';ctx.drawImage(glc,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    const shc=mk(W,H),sg=shc.getContext('2d');sg.drawImage(blurred(mc,{x:0,y:14,w:W,h:H},[8,3]),0,0);sg.globalCompositeOperation='source-in';sg.fillStyle='#000814';sg.fillRect(0,0,W,H);
    ctx.globalAlpha=.35;ctx.drawImage(shc,0,0);ctx.globalAlpha=1;
    const pc=mk(W,H),pg=pc.getContext('2d');pg.drawImage(img,r.x,r.y,r.w,r.h);pg.globalCompositeOperation='destination-in';pg.drawImage(mc,0,0);
    const rim=mk(W,H),rg=rim.getContext('2d');rg.shadowColor='rgba(255,230,200,.9)';rg.shadowBlur=8;rg.drawImage(mc,0,0);rg.shadowBlur=0;rg.globalCompositeOperation='destination-out';rg.drawImage(mc,0,0);
    ctx.drawImage(pc,0,0);ctx.globalAlpha=.35;ctx.drawImage(rim,0,0);ctx.globalAlpha=1;
  }else if(img){const r=place();ctx.save();ctx.beginPath();ctx.ellipse(W/2,H*.5,W*.4,H*.4,0,0,7);ctx.clip();ctx.drawImage(img,r.x,r.y,r.w,r.h);ctx.restore()}
  // mờ dần phía dưới
  g=ctx.createLinearGradient(0,H*.6,0,H*.88);g.addColorStop(0,'rgba(4,14,40,0)');g.addColorStop(1,'rgba(4,14,40,.97)');ctx.fillStyle=g;ctx.fillRect(0,H*.6,W,H*.28);ctx.fillStyle='rgba(4,14,40,.97)';ctx.fillRect(0,H*.88,W,H*.12+1);
  const glowText=(t,x,y,blur)=>{ctx.save();ctx.shadowColor='rgba(150,195,255,.95)';ctx.shadowBlur=blur;ctx.fillText(t,x,y);ctx.shadowBlur=blur*.4;ctx.fillText(t,x,y);ctx.restore();ctx.fillText(t,x,y)};
  const l1=el.l1.value.trim().toUpperCase(),l2=el.l2.value.trim().toUpperCase();
  ctx.textBaseline='middle';ctx.fillStyle='#ebf4ff';
  if(style===1){ // thẻ kính tai mèo
    const x0=70,y0=900,x1=W-70,y1=1200,r=40;
    const path=()=>{ctx.beginPath();ctx.moveTo(x0+r,y0);ctx.lineTo(x0+110,y0);ctx.lineTo(x0+150,y0-60);ctx.lineTo(x0+200,y0);ctx.lineTo(x1-200,y0);ctx.lineTo(x1-150,y0-60);ctx.lineTo(x1-110,y0);ctx.lineTo(x1-r,y0);ctx.arcTo(x1,y0,x1,y0+r,r);ctx.lineTo(x1,y1-r);ctx.arcTo(x1,y1,x1-r,y1,r);ctx.lineTo(x0+r,y1);ctx.arcTo(x0,y1,x0,y1-r,r);ctx.lineTo(x0,y0+r);ctx.arcTo(x0,y0,x0+r,y0,r);ctx.closePath()};
    const bl=blurred(cv,{x:0,y:0,w:W,h:H},[6,3]);ctx.save();path();ctx.clip();ctx.drawImage(bl,0,0);ctx.fillStyle='rgba(217,235,255,.16)';ctx.fillRect(0,0,W,H);ctx.restore();
    ctx.save();path();ctx.strokeStyle='rgba(224,240,255,.95)';ctx.lineWidth=3.5;ctx.shadowColor='rgba(170,205,255,.9)';ctx.shadowBlur=14;ctx.stroke();ctx.shadowBlur=0;ctx.stroke();ctx.restore();
    if(ASSET.caticon){const ic=ASSET.caticon;ctx.drawImage(ic,x0+95-ic.width/2,y0+75-ic.height/2)}
    ctx.textAlign='left';fit(l1,72,x1-x0-210);ctx.fillStyle='#fff';ctx.fillText(l1,x0+170,y0+96);
    ctx.strokeStyle='rgba(200,222,255,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x0+40,y0+168);ctx.lineTo(x1-40,y0+168);ctx.stroke();
    ctx.textAlign='center';fit(l2,42,x1-x0-80,700);ctx.fillStyle='#c4dcfa';ctx.fillText(l2,W/2,y0+232);
  }else if(style===2){ // viền khung sáng
    ctx.save();rr(34,34,W-68,H-68,46);ctx.strokeStyle='rgba(200,225,255,1)';ctx.lineWidth=4;ctx.shadowColor='rgba(150,195,255,.9)';ctx.shadowBlur=18;ctx.stroke();ctx.shadowBlur=6;ctx.stroke();ctx.restore();
    ctx.textAlign='left';fit(l1,96,W-170);ctx.fillStyle='#fff';glowText(l1,90,990,22);
    ctx.fillStyle='#78b4ff';rr(90,1058,14,90,7);ctx.fill();
    fit(l2,42,W-220,700);ctx.fillStyle='#c8e0ff';ctx.fillText(l2,128,1103);
    ctx.fillStyle='rgba(235,244,255,.95)';spark(W-120,990,16);spark(W-170,1040,9);
  }else{ // hai khối chữ
    ctx.textAlign='center';
    const s1=fit(l1,80,W-220);const w1=ctx.measureText(l1).width;const y1=990,y2=1105;
    ctx.save();ctx.shadowColor='rgba(0,0,0,.55)';ctx.shadowBlur=24;ctx.shadowOffsetY=6;rr(W/2-w1/2-44,y1-62,w1+88,124,28);ctx.fillStyle='#fff';ctx.fill();ctx.restore();
    ctx.fillStyle='#0e3278';ctx.fillText(l1,W/2,y1+2);
    fit(l2,42,W-260,700);const w2=ctx.measureText(l2).width;rr(W/2-w2/2-34,y2-40,w2+68,80,22);ctx.fillStyle='#256eeb';ctx.fill();
    ctx.fillStyle='#fff';ctx.fillText(l2,W/2,y2+1);
    ctx.fillStyle='rgba(235,244,255,.95)';spark(W/2+w1/2+60,y1-70,18);spark(W/2-w1/2-58,y1+60,11);
  }
  const tag=el.tag;
  if(tag){ctx.font=F(700,30);const tw=ctx.measureText(tag).width;const x=W-60-tw-44,y=el.tagY;rr(x,y,tw+44,58,29);ctx.fillStyle='rgba(8,30,70,.6)';ctx.fill();ctx.strokeStyle='rgba(230,240,255,.8)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ebf4ff';ctx.textAlign='left';ctx.fillText(tag,x+22,y+30)}
}
function say(t){if(el.st)el.st.textContent=t}
async function onFile(f){
  if(!f)return;say('Đang mở ảnh…');
  const im=new Image();
  im.onload=async()=>{
    img=im;mask=null;ox=0;oy=0;draw();
    say('Đang tách người khỏi nền (lần đầu có thể mất vài giây)…');
    try{const t=performance.now();mask=await makeMask(im);draw();say(`Xong (${((performance.now()-t)/1000).toFixed(1)} giây). Kéo ảnh hoặc chỉnh thanh bên dưới để căn cho đẹp.`)}
    catch(err){console.error(err);say('Máy này không tách được nền, đang dùng bản đơn giản. Bạn vẫn tải ảnh bìa được.');draw()}
  };
  im.onerror=()=>say('Không mở được ảnh này. Thử ảnh khác (JPG/PNG).');
  im.src=URL.createObjectURL(f);
}
async function download(){
  const b=await new Promise(r=>el.cv.toBlob(r,'image/jpeg',0.92));const name='anh-bia-tiktok.jpg';
  el.out.src=URL.createObjectURL(b);el.out.hidden=false;
  if(dlns){try{await dlns.save({filename:name,data:b});el.st2.textContent='Đã gửi lệnh tải ảnh. Nếu máy hỏi, bấm đồng ý.';return}catch(e){}}
  else if(ON_GH){
    const file=new File([b],name,{type:'image/jpeg'});
    if(navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});el.st2.textContent='Chọn "Lưu hình ảnh" để lưu vào máy.';return}catch(e){if(e.name==='AbortError')return}}
    const a=document.createElement('a');a.href=el.out.src;a.download=name;document.body.appendChild(a);a.click();a.remove();
  }
  el.st2.textContent='Ảnh bìa đã hiện bên dưới. Nếu máy không tự lưu, bấm giữ vào ảnh rồi chọn Lưu hình ảnh.';
}
window.TB={init(o){
  const q=id=>document.getElementById(id);
  el={cv:q('tbcv'),zoom:q('tbzoom'),posy:q('tbposy'),l1:q('tbl1'),l2:q('tbl2'),st:q('tbst'),st2:q('tbst2'),out:q('tbout'),tag:o.tag||'',tagY:o.tagY??370};
  if(!el.cv)return;
  el.l1.value=noEmoji(o.l1);el.l2.value=noEmoji(o.l2);
  q('tbfile').onchange=e=>onFile(e.target.files[0]);
  ['tbzoom','tbposy','tbl1','tbl2'].forEach(id=>q(id).addEventListener('input',draw));
  document.querySelectorAll('[data-tbs]').forEach(b=>{b.classList.toggle('on',+b.dataset.tbs===style);b.onclick=()=>{style=+b.dataset.tbs;document.querySelectorAll('[data-tbs]').forEach(x=>x.classList.toggle('on',x===b));draw()}});
  q('tbdl').onclick=download;
  let drag=null;const cv=el.cv;
  cv.addEventListener('pointerdown',e=>{if(!img)return;drag={x:e.clientX,y:e.clientY,ox,oy};cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{if(!drag)return;const k=W/cv.getBoundingClientRect().width;ox=drag.ox+(e.clientX-drag.x)*k;oy=drag.oy+(e.clientY-drag.y)*k;draw()});
  cv.addEventListener('pointerup',()=>drag=null);cv.addEventListener('pointercancel',()=>drag=null);
  if(img)say(mask?'Đang dùng ảnh bạn chọn trước đó. Chọn ảnh khác nếu muốn.':'');
  (document.fonts?document.fonts.load("800 64px 'Be Vietnam Pro'"):Promise.resolve()).catch(()=>{}).then(draw);
  draw();
},titleCase};
})();
