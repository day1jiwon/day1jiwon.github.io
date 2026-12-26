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
  document.getElementById("nextRank").textContent=!next?(ko?"가장 높은 등급이에요.":"Top rank reached."):ko?rank+"까지 "+gap+"회":gap+(gap===1?" rep to ":" reps to ")+rank;
}
range.addEventListener("input",preview);
preview();
const buttons=document.querySelectorAll(".filters button");
const views=document.querySelectorAll(".places figure");
buttons.forEach((b,i)=>b.addEventListener("click",()=>{
  buttons.forEach((el,j)=>el.setAttribute("aria-pressed",String(i===j)));
  views.forEach((figure,j)=>{figure.hidden=i!==j;});
}));
