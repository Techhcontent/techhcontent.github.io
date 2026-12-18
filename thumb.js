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
function place(){
  const z=+el.zoom.value/100;const s=Math.max(W/img.width,H/img.height)*z;const w=img.width*s,h=img.height*s;
  return {x:(W-w)/2+ox,y:(H-h)/2+oy+(+el.posy.value/100)*H,w,h};
}
function blurred(src,r,k){
  let c=mk(W,H),g=c.getContext('2d');g.drawImage(src,r.x,r.y,r.w,r.h);
  for(const d of k){const t=mk(Math.max(2,Math.round(c.width/d)),Math.max(2,Math.round(c.height/d)));const tg=t.getContext('2d');tg.imageSmoothingQuality='high';tg.drawImage(c,0,0,t.width,t.height);c=t}
  const out=mk(W,H),og=out.getContext('2d');og.imageSmoothingQuality='high';og.drawImage(c,0,0,W,H);return out;
}
function draw(){
  const cv=el.cv;if(!cv)return;const ctx=cv.getContext('2d');
  const rr=(x,y,w,h,r)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()};
  const fit=(t,max,maxW)=>{let s=max;ctx.font=`800 ${s}px 'Be Vietnam Pro',sans-serif`;while(ctx.measureText(t).width>maxW&&s>28){s-=2;ctx.font=`800 ${s}px 'Be Vietnam Pro',sans-serif`}return s};
  const spark=(x,y,s)=>{ctx.beginPath();ctx.moveTo(x,y-s);ctx.lineTo(x+s*.22,y-s*.22);ctx.lineTo(x+s,y);ctx.lineTo(x+s*.22,y+s*.22);ctx.lineTo(x,y+s);ctx.lineTo(x-s*.22,y+s*.22);ctx.lineTo(x-s,y);ctx.lineTo(x-s*.22,y-s*.22);ctx.closePath();ctx.fill()};
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  if(img){const r=place();ctx.drawImage(blurred(img,r,[4,4,3]),0,0);ctx.fillStyle='rgba(14,52,110,.55)';ctx.fillRect(0,0,W,H);ctx.fillStyle='rgba(0,8,24,.18)';ctx.fillRect(0,0,W,H)}
  else{ctx.fillStyle='#163f78';ctx.fillRect(0,0,W,H)}
  let g=ctx.createRadialGradient(W/2,H*.42,H*.2,W/2,H*.42,H*.85);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,6,20,.6)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  if(img&&mask){
    const r=place();const mc=mk(W,H);mc.getContext('2d').drawImage(mask,r.x,r.y,r.w,r.h);
    const glc=mk(W,H),gg=glc.getContext('2d');gg.drawImage(blurred(mc,{x:0,y:0,w:W,h:H},[8,4,3]),0,0);gg.globalCompositeOperation='source-in';gg.fillStyle='#96c3ff';gg.fillRect(0,0,W,H);
    ctx.globalAlpha=.32;ctx.globalCompositeOperation='screen';ctx.drawImage(glc,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    const shc=mk(W,H),sg=shc.getContext('2d');sg.drawImage(blurred(mc,{x:0,y:16,w:W,h:H},[10,3]),0,0);sg.globalCompositeOperation='source-in';sg.fillStyle='#000814';sg.fillRect(0,0,W,H);
    ctx.globalAlpha=.4;ctx.drawImage(shc,0,0);ctx.globalAlpha=1;
    const rim=mk(W,H),rg=rim.getContext('2d');rg.shadowColor='rgba(210,230,255,.95)';rg.shadowBlur=14;rg.drawImage(mc,0,0);rg.shadowBlur=0;rg.globalCompositeOperation='destination-out';rg.drawImage(mc,0,0);
    ctx.globalAlpha=.55;ctx.drawImage(rim,0,0);ctx.globalAlpha=1;
    const pc=mk(W,H),pg=pc.getContext('2d');pg.drawImage(img,r.x,r.y,r.w,r.h);pg.globalCompositeOperation='destination-in';pg.drawImage(mc,0,0);
    ctx.drawImage(pc,0,0);ctx.globalAlpha=.06;ctx.globalCompositeOperation='screen';ctx.drawImage(pc,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  }else if(img){const r=place();ctx.save();ctx.beginPath();ctx.ellipse(W/2,H*.42,W*.42,H*.42,0,0,7);ctx.clip();ctx.drawImage(img,r.x,r.y,r.w,r.h);ctx.restore()}
  g=ctx.createLinearGradient(0,H*.5,0,H);g.addColorStop(0,'rgba(5,18,44,0)');g.addColorStop(.5,'rgba(5,18,44,.86)');g.addColorStop(1,'rgba(5,18,44,.98)');ctx.fillStyle=g;ctx.fillRect(0,H*.5,W,H*.5);
  ctx.strokeStyle='rgba(225,238,255,.9)';ctx.lineWidth=5;ctx.lineCap='square';const L=70,m=48;
  [[m,m,1,1],[W-m,m,-1,1],[m,H-m,1,-1],[W-m,H-m,-1,-1]].forEach(([x,y,dx,dy])=>{ctx.beginPath();ctx.moveTo(x+dx*L,y);ctx.lineTo(x,y);ctx.lineTo(x,y+dy*L);ctx.stroke()});
  ctx.fillStyle='rgba(205,228,255,.9)';[[120,330,22],[965,250,28],[930,420,14],[150,520,12],[985,610,18],[95,700,10]].forEach(a=>spark(...a));
  const tag=el.tag;
  if(tag){ctx.font="700 30px 'Be Vietnam Pro',sans-serif";const tw=ctx.measureText(tag).width;rr(m+20,m+20,tw+44,58,29);ctx.fillStyle='rgba(8,30,70,.7)';ctx.fill();ctx.strokeStyle='rgba(180,210,250,.85)';ctx.lineWidth=2;ctx.stroke();ctx.fillStyle='#ebf4ff';ctx.textBaseline='middle';ctx.textAlign='left';ctx.fillText(tag,m+42,m+50)}
  const l1=el.l1.value.trim().toUpperCase(),l2=el.l2.value.trim().toUpperCase();
  ctx.textAlign='center';ctx.textBaseline='middle';
  const s1=fit(l1,64,W-200),w1=ctx.measureText(l1).width,by0=H-330,bh=s1+52;
  if(l1){rr((W-w1)/2-36,by0,w1+72,bh,22);ctx.fillStyle='rgba(6,22,52,.8)';ctx.fill();ctx.strokeStyle='rgba(200,222,255,.92)';ctx.lineWidth=4;ctx.stroke();ctx.fillStyle='#fff';ctx.fillText(l1,W/2,by0+bh/2+2)}
  if(l2){fit(l2,78,W-140);ctx.fillStyle='rgba(0,10,30,.65)';ctx.fillText(l2,W/2+3,by0+bh+74);ctx.fillStyle='#c4dcfa';ctx.fillText(l2,W/2,by0+bh+70)}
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
  el={cv:q('tbcv'),zoom:q('tbzoom'),posy:q('tbposy'),l1:q('tbl1'),l2:q('tbl2'),st:q('tbst'),st2:q('tbst2'),out:q('tbout'),tag:o.tag||''};
  if(!el.cv)return;
  el.l1.value=noEmoji(o.l1);el.l2.value=noEmoji(o.l2);
  q('tbfile').onchange=e=>onFile(e.target.files[0]);
  ['tbzoom','tbposy','tbl1','tbl2'].forEach(id=>q(id).addEventListener('input',draw));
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
