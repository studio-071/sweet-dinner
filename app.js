const $=s=>document.querySelector(s),pad=n=>String(n).padStart(2,"0");
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const W=[...WORKS].sort((a,b)=>a.no-b.no);           // 번호순 정렬
const byNo=Object.fromEntries(W.map(w=>[w.no,w]));
const heart='<svg class="heart" viewBox="0 0 100 90"><use href="#h"/></svg>';
const srcsOf=w=>w.img?[w.img]:["jpg","png","jpeg","webp"].map(e=>`images/work${pad(w.no)}.${e}`);

function setPic(el,srcs,alt,lab){
  const ph=`<div class="ph"><b>🍰</b>${esc(lab)}</div>`;
  srcs=[].concat(srcs||[]).filter(Boolean);
  if(!srcs.length){el.innerHTML=ph;return}
  const im=new Image();im.alt=alt;el.innerHTML="";el.append(im);let i=0;
  im.onerror=()=>{if(el.firstChild!==im)return;if(++i<srcs.length)im.src=srcs[i];else el.innerHTML=ph};
  im.src=srcs[0];
}
function ringSVG(){
  const cx=275,cy=330,rx=263,ry=313,n=40;let s="";
  for(let i=0;i<n;i++){
    const t=i/n*2*Math.PI-Math.PI/2,x=cx+rx*Math.cos(t),y=cy+ry*Math.sin(t);
    const a=Math.atan2(Math.sin(t)/ry,Math.cos(t)/rx)*180/Math.PI+90,k=i%2?0.18:0.24;
    s+=`<use href="#h" width="100" height="90" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(${k}) translate(-50 -45)"/>`;
  }
  return `<svg class="ring" viewBox="0 0 550 660" aria-hidden="true">${s}</svg>`;
}
document.querySelectorAll(".frame").forEach(f=>{const w=document.createElement("div");w.className="fw";f.replaceWith(w);w.append(f);w.insertAdjacentHTML("beforeend",ringSVG())});

let cur=W.length?W[0].no:0;
function renderArt(){
  const w=byNo[cur];if(!w)return;
  $("#aT").textContent=w.title;
  $("#aS").textContent="ORDER No."+pad(w.no)+(w.author?" · "+w.author:"");
  $("#nT").textContent="No."+pad(w.no)+" ♥ "+w.title;
  $("#aX").textContent=w.text;
  setPic($("#aImg"),srcsOf(w),w.title,w.title+"\n그림을 넣어주세요");
  document.title=w.title+" · "+SITE.logo1+" "+SITE.logo2;
}
function tile(w){return `<button class="tile" data-go="art-${w.no}">${heart}<span>${esc(w.title)}</span><u></u><i>No.${pad(w.no)}</i></button>`}
function renderAll(){
  $("#l1").textContent=SITE.logo1;$("#l2").textContent=SITE.logo2;
  $("#hint").textContent=SITE.hint;
  $("#lines").textContent=SITE.line1+"\n\n"+SITE.line2;
  $("#menuT").textContent=SITE.menuTitle;$("#menuS").textContent=SITE.menuSub;
  setPic($("#mainImg"),SITE.mainImage,SITE.logo1+" "+SITE.logo2,"대표 그림을 넣어주세요");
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
