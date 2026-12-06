const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,"0");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const W=[...WORKS].sort((a,b)=>a.no-b.no);           // 번호순 정렬
const byNo=Object.fromEntries(W.map(w=>[w.no,w]));
const heart='<svg class="heart" viewBox="0 0 100 90"><use href="#h"/></svg>';
const EXTS=["png","jpg","jpeg","webp","PNG","JPG","JPEG","WEBP"];
const srcsOf=w=>w.img?[w.img]:["images/",""].flatMap(d=>EXTS.map(e=>`${d}work${pad(w.no)}.${e}`));

/* 원 안에 그림 전체가 잘리지 않고 들어가도록 크기를 맞춰요 (세로·가로·정사각 모두) */
function fitCircle(im){
  const a=im.naturalWidth/im.naturalHeight,d=Math.sqrt(1+a*a),k=0.96;
  im.style.width=(a/d*k*100)+"%";im.style.height=(1/d*k*100)+"%";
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
  setPic($("#aImg"),srcsOf(w),w.title,"",true);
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
