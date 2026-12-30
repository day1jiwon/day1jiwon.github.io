"use strict";
const ko=document.documentElement.lang==="ko";
const range=document.getElementById("reps");
const bands=Array.from(document.querySelectorAll("[data-goal]"));
function preview(){
  const reps=range.valueAsNumber;
  const n=bands.filter(b=>Number(b.dataset.goal)<=reps).length-1;
  bands.forEach((b,i)=>{ b.hidden=i!==n; });
  const unit=ko?reps+"회":reps+(reps===1?" rep":" reps");
  document.getElementById("replabel").value=unit;
  range.setAttribute("aria-valuetext",unit);
  const next=bands[n+1];
  const gap=next?Number(next.dataset.goal)-reps:0;
  const rank=next?.querySelector("h3").textContent;
  document.getElementById("nextRank").textContent=!next?(ko?"가장 높은 등급이에요":"Top rank reached"):ko?rank+"까지 "+gap+"회":gap+(gap===1?" rep to ":" reps to ")+rank;
}
range.addEventListener("input",preview);
preview();
const buttons=document.querySelectorAll(".filters button");
const views=document.querySelectorAll(".places figure");
buttons.forEach((b,i)=>b.addEventListener("click",()=>{
  buttons.forEach((el,j)=>el.setAttribute("aria-pressed",String(i===j)));
  views.forEach((figure,j)=>{figure.hidden=i!==j;});
}));

// 무음 시연을 한 번만 재생한다. 동작 줄이기에서는 마지막 동점 장면을 먼저 보여 준다.
const demo=document.querySelector("#run");
const watch=document.querySelector(".watch");
if(demo && watch){
  const still=matchMedia("(prefers-reduced-motion: reduce)");
  const label=watch.querySelector("span");
  const play=label.textContent;
  const pause=ko?"일시 정지":"Pause";
  const resume=ko?"계속 보기":"Resume";
  const again=ko?"다시 보기":"Replay";
  let automatic=!still.matches && !navigator.connection?.saveData;
  const setLabel=(text,playing=false)=>{
    watch.classList.toggle("playing",playing);
    label.textContent=text;
  };
  function start(){
    automatic=false;
    demo.muted=true;
    demo.play().catch(()=>setLabel(play));
  }
  demo.addEventListener("playing",()=>setLabel(pause,true));
  demo.addEventListener("pause",()=>setLabel(resume));
  demo.addEventListener("ended",()=>setLabel(again));
  demo.addEventListener("error",()=>{ watch.hidden=true; });
  watch.hidden=!!demo.error;
  const toggle=()=>demo.paused?start():demo.pause();
  watch.addEventListener("click",toggle);
  demo.addEventListener("click",toggle);
  document.addEventListener("visibilitychange",()=>{if(document.hidden)demo.pause()});
  still.addEventListener("change",()=>{automatic=false;if(still.matches)demo.pause()});
  if("IntersectionObserver" in window){
    new IntersectionObserver(([entry])=>{
      if(entry.intersectionRatio<.5)demo.pause();
      else if(automatic && !document.hidden)start();
    },{threshold:.5}).observe(demo);
  }
}
