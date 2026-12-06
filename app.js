const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,"0");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const W=[...WORKS].sort((a,b)=>a.no-b.no);           // 번호순 정렬
const byNo=Object.fromEntries(W.map(w=>[w.no,w]));
const heart='<svg class="heart" viewBox="0 0 100 90"><use href="#h"/></svg>';
const EXTS=["png","jpg","jpeg","webp","PNG","JPG","JPEG","WEBP"];
const srcsOf=w=>w.img?[w.img]:["images/",""].flatMap(d=>EXTS.map(e=>`${d}work${pad(w.no)}.${e}`));

/* 원 안에 그림이 잘리지 않으면서 최대한 크게: 투명 PNG는 실제로 그려진 부분 기준으로 맞춰요 */
function fitCircle(im){
  const w=im.naturalWidth,h=im.naturalHeight,k=0.96;
  let cx=w/2,cy=h/2,r=Math.hypot(w,h)/2;              // 기본: 그림 전체 사각형이 원에 들어가는 크기
  try{
    const s=Math.min(1,480/Math.max(w,h)),cw=Math.max(1,Math.round(w*s)),ch=Math.max(1,Math.round(h*s));
    const cv=document.createElement("canvas");cv.width=cw;cv.height=ch;
    const g=cv.getContext("2d",{willReadFrequently:true});g.drawImage(im,0,0,cw,ch);
    const d=g.getImageData(0,0,cw,ch).data;
    let x0=cw,y0=ch,x1=-1,y1=-1;
    for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(d[(y*cw+x)*4+3]>6){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
    if(x1>=0){
      const mx=(x0+x1+1)/2,my=(y0+y1+1)/2;let m=0;
      for(let y=0;y<ch;y++)for(let x=0;x<cw;x++)if(d[(y*cw+x)*4+3]>6){const q=(x+.5-mx)**2+(y+.5-my)**2;if(q>m)m=q}
      cx=mx/s;cy=my/s;r=Math.max(Math.sqrt(m)/s,1);
    }
  }catch(e){}
  const f=50*k/r;                                       // 프레임 폭 100 기준으로 환산한 배율
  Object.assign(im.style,{position:"absolute",maxWidth:"none",padding:"0",objectFit:"fill"});
  im.style.width=(w*f)+"%";im.style.height=(h*f)+"%";
  im.style.left=(50-cx*f)+"%";im.style.top=(50-cy*f)+"%";
}
function setPic(el,srcs,alt,lab,fit){
  const ph=lab?`<div class="ph"><b>🍰</b>${esc(lab)}</div>`:"";
  srcs=[].concat(srcs||[]).filter(Boolean);
  if(!srcs.length){el.innerHTML=ph;return}
  const im=new Image();im.alt=alt;el.innerHTML="";el.append(im);let i=0;
  im.onerror=()=>{if(el.firstChild!==im)return;if(++i<srcs.length)im.src=srcs[i];else el.innerHTML=ph};
  if(fit)im.onload=()=>fitCircle(im);
  im.src=srcs[0];
}
let cur=W.length?W[0].no:0;
function renderArt(){
  const w=byNo[cur];if(!w)return;
  $("#aT").textContent=w.title;
  $("#aS").textContent="ORDER No."+pad(w.no)+(w.author?" · "+w.author:"");
  $("#nT").textContent="No."+pad(w.no)+" ♥ "+w.title;
  $("#aX").textContent=w.text;
  setPic($("#aImg"),srcsOf(w),w.title,"",false);
  document.title=w.title+" · "+SITE.logo1+" "+SITE.logo2;
}
function tile(w){return `<button class="tile" data-go="art-${w.no}">${heart}<span>${esc(w.title)}</span><u></u><i>No.${pad(w.no)}</i></button>`}
function renderAll(){
  $("#l1").textContent=SITE.logo1;$("#l2").textContent=SITE.logo2;
  $("#hint").textContent=SITE.hint;
  $("#lines").textContent=SITE.line1+"\n\n"+SITE.line2;
  $("#menuT").textContent=SITE.menuTitle;$("#menuS").textContent=SITE.menuSub;
  setPic($("#mainImg"),[SITE.mainImage,ASSETS.cake],SITE.logo1+" "+SITE.logo2,"대표 그림을 넣어주세요");
  SITE.footer.forEach((t,i)=>$("#f"+i).textContent=t);
  const groups=COURSES.map(([a,b,n])=>[n,W.filter(w=>w.no>=a&&w.no<=b)]);
  const rest=W.filter(w=>!COURSES.some(([a,b])=>w.no>=a&&w.no<=b));
  if(rest.length)groups.push(["기타",rest]);
  $("#menu").innerHTML=groups.filter(g=>g[1].length).map(([n,l])=>`<div class="course">${esc(n)} ♥</div><div class="grid">${l.map(tile).join("")}</div>`).join("");
  renderArt();
}
function show(v){["open","menu","art"].forEach(k=>$("#v-"+k).classList.toggle("on",k===v));scrollTo(0,0)}
function route(){
  const h=location.hash.slice(1),m=h.match(/^art-(\d+)$/);
  if(m&&byNo[+m[1]]){cur=+m[1];renderArt();show("art")}
  else{document.title=SITE.logo1+" "+SITE.logo2;show(h==="menu"?"menu":"open")}
}
function step(d){const i=W.findIndex(w=>w.no===cur);location.hash="art-"+W[(i+d+W.length)%W.length].no}
document.addEventListener("click",e=>{const t=e.target.closest("[data-go]");if(t)location.hash=t.dataset.go});
$("#logo").onclick=()=>location.hash="menu";
$("#prev").onclick=()=>step(-1);
$("#next").onclick=()=>step(1);
renderAll();addEventListener("hashchange",route);route();

/* images 폴더가 없어도 기본 이미지가 보이게 */
document.querySelectorAll("img[data-fb]").forEach(im=>{
  const fb=ASSETS[im.dataset.fb],fix=()=>{if(im.src!==fb)im.src=fb};
  im.addEventListener("error",fix);if(im.complete&&!im.naturalWidth)fix();
});
(()=>{const t=new Image();t.onerror=()=>{$("#aImg").style.backgroundImage=`url("${ASSETS.frameBg}")`};t.src="images/frame-bg.webp"})();
