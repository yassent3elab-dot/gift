const $=id=>document.getElementById(id);
const screens=[...document.querySelectorAll(".screen")];
function show(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo({top:0,behavior:"smooth"});}
const question="اجمل حاجه داخل بيها 2027 ؟";
let pos=0,typing;
function typeQuestion(){if(typing)return;typing=setInterval(()=>{pos++;$("typedText").textContent=question.slice(0,pos);if(pos>=question.length){clearInterval(typing);typing=null;}},115);}
window.addEventListener("load",()=>setTimeout(typeQuestion,700));
$("searchBtn").addEventListener("click",()=>{const song=$("song");song.play().catch(()=>{});if(pos<question.length){if(typing)clearInterval(typing);$("typedText").textContent=question;pos=question.length;}$("searchDots").classList.add("show");setTimeout(()=>{$("searchDots").classList.remove("show");$("answer").classList.add("show");},900);setTimeout(()=>show("mainScreen"),3000);});
$("startJourney").addEventListener("click",()=>$("promises").scrollIntoView({behavior:"smooth",block:"start"}));
document.querySelectorAll(".envelope").forEach(card=>card.addEventListener("click",()=>card.classList.toggle("open")));
$("musicButton").addEventListener("click",()=>{show("musicScreen");const song=$("song");if(song.paused)song.play().catch(()=>{});});
document.querySelectorAll("[data-close]").forEach(btn=>btn.addEventListener("click",()=>{show("mainScreen");}));
$("openLetter").addEventListener("click",()=>show("letterScreen"));
const startDate=new Date(2025,6,28,0,0,0).getTime();
function updateCounter(){let diff=Math.max(0,Date.now()-startDate);const day=Math.floor(diff/86400000);diff%=86400000;const hour=Math.floor(diff/3600000);diff%=3600000;const minute=Math.floor(diff/60000);const second=Math.floor(diff%60000/1000);$("days").textContent=String(day).padStart(3,"0");$("hours").textContent=String(hour).padStart(2,"0");$("minutes").textContent=String(minute).padStart(2,"0");$("seconds").textContent=String(second).padStart(2,"0");}
updateCounter();setInterval(updateCounter,1000);
function addHeart(){const el=document.createElement("span");el.className="float-heart";el.textContent=Math.random()>.5?"♡":"♥";el.style.left=Math.random()*100+"%";el.style.bottom="-20px";el.style.fontSize=(12+Math.random()*15)+"px";$("mainScreen").appendChild(el);setTimeout(()=>el.remove(),8000);}
setInterval(()=>{if($("mainScreen").classList.contains("active"))addHeart();},1900);
