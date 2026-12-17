/* خلفية إسلامية + نجوم طائرة خلف المحتوى (لا تغطي أي نص) */
(function(){
  if(window.__islBg)return;window.__islBg=1;
  var starRaw="<svg xmlns='http://www.w3.org/2000/svg' viewBox='-50 -50 100 100'><path d='M0-46 13-13 46 0 13 13 0 46-13 13-46 0-13-13Z' fill='#2f9d63'/><path d='M0-20 6-6 20 0 6 6 0 20-6 6-20 0-6-6Z' fill='#e3f5ea'/></svg>";
  var tileRaw="<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120' fill='none' stroke='#7f9a8c' stroke-opacity='.2' stroke-width='1.2'>"+
    "<g id='s'><rect x='-24' y='-24' width='48' height='48'/><rect x='-24' y='-24' width='48' height='48' transform='rotate(45)'/></g>"+
    "<use href='#s' x='60' y='60'/><use href='#s' x='0' y='0'/><use href='#s' x='120' y='0'/><use href='#s' x='0' y='120'/><use href='#s' x='120' y='120'/></svg>";
  var star=encodeURIComponent(starRaw),tile=encodeURIComponent(tileRaw);
  var css="#isl-bg{position:fixed;inset:0;z-index:-1;pointer-events:none;overflow:hidden;background-color:#f6f9f7;"+
    "background-image:radial-gradient(ellipse at 50% 18%,rgba(255,255,255,.75),rgba(255,255,255,0) 62%),url(\"data:image/svg+xml,"+tile+"\");background-size:auto,120px 120px}"+
    "#isl-bg i{position:absolute;bottom:-40px;display:block;background:url(\"data:image/svg+xml,"+star+"\") center/contain no-repeat;opacity:0;will-change:transform,opacity;animation:islFly linear infinite}"+
    "@keyframes islFly{0%{transform:translate3d(0,0,0) rotate(0);opacity:0}12%{opacity:var(--o,.3)}85%{opacity:var(--o,.3)}100%{transform:translate3d(var(--dx,20px),-112vh,0) rotate(var(--r,90deg));opacity:0}}"+
    "@media (prefers-reduced-motion:reduce){#isl-bg i{display:none}}";
  css+="html[data-time=night] #isl-bg{background-color:#0c1224;background-image:radial-gradient(ellipse at 50% 18%,rgba(90,125,200,.18),rgba(0,0,0,0) 62%),url(\"data:image/svg+xml,"+tile+"\");opacity:1}html[data-time=night] #isl-bg i{filter:brightness(.55)}html[data-time=sunset] #isl-bg{background-color:#fbefd9}html[data-time=dawn] #isl-bg{background-color:#f1effa}";
  var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
  function mk(){
    var d=document.createElement("div");d.id="isl-bg";d.setAttribute("aria-hidden","true");
    var n=window.innerWidth<600?12:20;
    for(var k=0;k<n;k++){
      var i=document.createElement("i"),z=7+Math.random()*15,dur=16+Math.random()*20;
      i.style.cssText="left:"+(Math.random()*96).toFixed(1)+"%;width:"+z.toFixed(1)+"px;height:"+z.toFixed(1)+"px;animation-duration:"+dur.toFixed(1)+"s;animation-delay:-"+(Math.random()*dur).toFixed(1)+"s;--o:"+(.16+Math.random()*.16).toFixed(2)+";--dx:"+((Math.random()-.5)*90).toFixed(0)+"px;--r:"+((Math.random()<.5?-1:1)*(60+Math.random()*120)).toFixed(0)+"deg";
      d.appendChild(i);
    }
    document.body.insertBefore(d,document.body.firstChild);
  }
  if(document.body)mk();else document.addEventListener("DOMContentLoaded",mk);
})();
