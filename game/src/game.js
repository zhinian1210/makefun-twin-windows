import {SCENES,drawScene} from "./scenes.js";
const L=document.getElementById("left"),R=document.getElementById("right");
const $=id=>document.getElementById(id);
let scene=0,found=new Set(),hints=3,score=0,secs=0,cursor=[280,210],flash=null;
const demo=new URLSearchParams(location.search).get("demo");
function render(){
 for(const [cv,v] of [[L,0],[R,1]]){const x=cv.getContext("2d");drawScene(x,scene,v);
  for(const i of found){const [a,b,r]=SCENES[scene].diffs[i];
   x.strokeStyle="#ffd166";x.lineWidth=5;x.beginPath();x.arc(a,b,r+8,0,7);x.stroke();
   x.fillStyle="#06d6a0";x.beginPath();x.arc(a+r+4,b-r-4,13,0,7);x.fill();
   x.fillStyle="#fff";x.font="bold 16px sans-serif";x.fillText("✓",a+r-2,b-r+2);}
  if(flash){x.strokeStyle="#ef476f";x.lineWidth=4;x.beginPath();x.arc(flash[0],flash[1],26,0,7);x.stroke()}
  x.strokeStyle="#ffffffcc";x.lineWidth=2;x.beginPath();x.arc(cursor[0],cursor[1],16,0,7);x.stroke();
 }
 $("level").textContent=SCENES[scene].name;
 $("remain").textContent=`Still to find: ${SCENES[scene].diffs.length-found.size}`;
 $("score").textContent=`⭐ ${score}`;
 $("timer").textContent=`⏱ ${Math.floor(secs/60)}:${String(secs%60).padStart(2,"0")}`;
 $("hint").textContent=`💡 Hint (${hints})`;
}
function pick(px,py){
 const i=SCENES[scene].diffs.findIndex((d,k)=>!found.has(k)&&Math.hypot(px-d[0],py-d[1])<=d[2]+14);
 if(i>=0){found.add(i);score+=100;beep(880);$("msg").textContent=found.size===SCENES[scene].diffs.length?"🎉 Scene complete! Next scene →":"Found one! Keep looking…";}
 else{score=Math.max(0,score-25);secs+=5;flash=[px,py];beep(180);$("msg").textContent="Not there — −25 pts, +5s. Look again!";setTimeout(()=>{flash=null;render()},600);}
 render();
}
function beep(f){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.frequency.value=f;g.gain.value=.08;o.connect(g).connect(a.destination);o.start();o.stop(a.currentTime+.15)}catch(e){}}
for(const cv of [L,R])cv.addEventListener("click",e=>{const r=cv.getBoundingClientRect();pick((e.clientX-r.left)*560/r.width,(e.clientY-r.top)*420/r.height)});
document.addEventListener("keydown",e=>{
 const s=e.shiftKey?4:14;
 if(e.key==="ArrowLeft")cursor[0]-=s;else if(e.key==="ArrowRight")cursor[0]+=s;
 else if(e.key==="ArrowUp")cursor[1]-=s;else if(e.key==="ArrowDown")cursor[1]+=s;
 else if(e.key==="Enter")pick(cursor[0],cursor[1]);else return;
 e.preventDefault();render();});
$("hint").onclick=()=>{if(hints<=0)return;const i=SCENES[scene].diffs.findIndex((d,k)=>!found.has(k));
 if(i<0)return;hints--;flash=SCENES[scene].diffs[i];score=Math.max(0,score-40);render();
 setTimeout(()=>{flash=null;render()},1200);};
$("next").onclick=()=>{scene=(scene+1)%SCENES.length;found=new Set();hints=3;secs=0;$("msg").textContent="New scene — find them all!";render();};
setInterval(()=>{if(!demo){secs++;render()}},1000);
if(demo){scene=+demo.split("-")[0];const n=+demo.split("-")[1];for(let i=0;i<n;i++)found.add(i);score=n*100;secs=47;}
render();
