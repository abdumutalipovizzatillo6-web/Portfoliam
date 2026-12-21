// Firebase sozlamalarini firebase-config.js faylida kiriting.
import { firebaseConfig } from "./firebase-config.js";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));

const canvas=document.getElementById("stars"),ctx=canvas.getContext("2d");let dots=[];
function resize(){canvas.width=innerWidth*devicePixelRatio;canvas.height=innerHeight*devicePixelRatio;ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);dots=Array.from({length:Math.min(100,Math.floor(innerWidth/10))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.3+.3,a:Math.random()*.55+.15}))}
function draw(){ctx.clearRect(0,0,innerWidth,innerHeight);dots.forEach(d=>{ctx.fillStyle=`rgba(130,215,255,${d.a})`;ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,Math.PI*2);ctx.fill()});requestAnimationFrame(draw)}addEventListener("resize",resize);resize();draw();

async function loadProjects(){
  if(!firebaseConfig.apiKey || firebaseConfig.apiKey==="PASTE_YOUR_API_KEY") return;
  try{
    const app=initializeApp(firebaseConfig),db=getFirestore(app);
    const snap=await getDocs(query(collection(db,"projects"),orderBy("createdAt","desc")));
    if(snap.empty)return;
    const grid=document.getElementById("projectsGrid");grid.innerHTML="";
    snap.forEach(doc=>{const p=doc.data();const card=document.createElement("article");card.className="project-card glass";
      const visual=document.createElement("div");visual.className="project-visual visual-one";
      if(p.image){visual.style.backgroundImage=`linear-gradient(#07132655,#07132699),url("${p.image}")`;visual.style.backgroundSize="cover";visual.style.backgroundPosition="center"}
      const num=document.createElement("span");num.textContent="PROJECT";const title=document.createElement("b");title.textContent=(p.title||"LOYIHA").toUpperCase();visual.append(num,title);
      const info=document.createElement("div");info.className="project-info";const inner=document.createElement("div");const h=document.createElement("h3");h.textContent=p.title||"Nomsiz loyiha";const desc=document.createElement("p");desc.textContent=p.description||"";inner.append(h,desc);info.append(inner);
      if(p.url){const link=document.createElement("a");link.className="project-arrow";link.href=p.url;link.target="_blank";link.rel="noreferrer";link.textContent="↗";info.append(link)}
      const tags=document.createElement("div");tags.className="project-tags";(p.tags||[]).forEach(t=>{const s=document.createElement("span");s.textContent=t;tags.append(s)});card.append(visual,info,tags);grid.append(card);
    });
  }catch(e){console.warn("Firebase loyihalari yuklanmadi:",e)}
}
loadProjects();