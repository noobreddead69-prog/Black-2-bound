const docsUrl="https://magickappy.github.io/boundless-black-2/docs/";
const tabs=[...document.querySelectorAll(".tab[data-tab]")];
function show(section){
  document.getElementById(section).scrollIntoView({behavior:"smooth",block:"start"});
  tabs.forEach(t=>t.classList.toggle("active",t.dataset.tab===section));
}
tabs.forEach(t=>t.addEventListener("click",()=>show(t.dataset.tab)));
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.open)));
document.getElementById("reload").addEventListener("click",()=>{const f=document.getElementById("docs");f.src=docsUrl;});
document.getElementById("open-original").addEventListener("click",()=>window.open(docsUrl,"_blank","noopener"));
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
