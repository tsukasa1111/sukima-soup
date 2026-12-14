"use strict";
const $=id=>document.getElementById(id),key="sukima.soup.best.v1";
const targets=[300,250,350,200,400,280,320];
let round=targets.indexOf(Number(new URLSearchParams(location.search).get("goal")));
if(round<0)round=0;
let best=Infinity,total=0,finished=false,noticeTimer;
try{
  const saved=localStorage.getItem(key);
  if(saved && /^\d+$/.test(saved))best=Number(saved);
}catch{}
if(isFinite(best))$("best").textContent=best;
const selection=new Set();
const plates=menu.map(([name,amount,grams,art],i)=>{
  const b=document.createElement("button");
  b.innerHTML='<svg viewBox="-48 -36 96 72" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cy="15" rx="41" ry="17" fill="#eadac0"/>'+art+'</svg>'+name+'<small></small>';
  b.onclick=()=>{
    if(finished)return;
    if(selection.has(i))selection.delete(i);
    else selection.add(i);
    update();
  };
  $("choices").append(b);
  return b;
});
function update(){
  const goal=targets[round];
  total=0;
  plates.forEach((b,i)=>{
    const [,amount,weight]=menu[i];
    const picked=selection.has(i);
    b.disabled=finished;
    b.setAttribute("aria-pressed",String(picked));
    b.querySelector("small").textContent=finished?weight+"g":amount;
    if(picked)total+=weight;
  });
  const coords=[[173,82],[93,92],[250,70],[125,49],[236,102],[197,43],[67,65],[289,87],[137,108],[190,107],[258,48],[165,66]];
  $("toppings").innerHTML=Array.from(selection,(i,n)=>{
    const [x,y]=coords[n];
    return place(menu[i][3],x,y,(i*13)%32-16,1.06);
  }).join("");
  $("weigh").disabled=!selection.size;
  $("choose").hidden=finished;
  $("result").hidden=!finished;
  $("weight").textContent=finished?total:goal;
  $("label").textContent=finished?"目標 "+goal+"g に対して":"目標の重さ";
  if(finished){
    const error=Math.abs(total-goal);
    if(error<best){
      best=error;
      $("best").textContent=best;
      try{localStorage.setItem(key,String(best))}catch{}
    }
    $("diff").textContent=error===0?"ぴったり！":error+"g "+(total>goal?"オーバー":"足りない！");
    $("tip").textContent=error===0?"神の目分量！ 満点の一杯":error<=10?"お見事！ 麻辣湯の達人":error<=30?"惜しい！ あとひと調整":"お皿の重さを見直そう";
  }else{
    $("diff").textContent="具材 "+selection.size+" 皿";
    $("tip").textContent=selection.size?"もう一度タップでお皿を戻せます":"お皿をタップして具材を選ぼう";
  }
}
function notice(text){
  $("notice").textContent=text;
  clearTimeout(noticeTimer);
  noticeTimer=setTimeout(()=>$("notice").textContent="重さはゲーム用です。スープは含みません。",3200);
}
$("weigh").onclick=()=>{finished=true;update()};
function restart(next){
  if(next){round=(round+1)%targets.length;selection.clear()}
  finished=false;
  update();
}
$("redo").onclick=()=>restart(false);
$("next").onclick=()=>restart(true);
$("share").onclick=()=>{
  const url=new URL("./",location.href);
  url.searchParams.set("goal",targets[round]);
  const text="麻辣湯チャレンジ｜"+targets[round]+"gを狙って"+total+"g！\n"+$("diff").textContent+" "+Array.from(selection,i=>menu[i][0]).join("・")+"入り\n#麻辣湯チャレンジ";
  shareText("麻辣湯チャレンジ",text,url.href);
};
async function shareText(title,text,url){
  if(navigator.share){
    try{await navigator.share({title,text,url});return}
    catch(error){if(error.name==="AbortError")return}
  }
  const full=text+"\n"+url;
  try{await navigator.clipboard.writeText(full);notice("シェア文とリンクをコピーしました")}
  catch{
    const dialog=document.querySelector("dialog"),field=dialog.querySelector("textarea");
    field.value=full;
    dialog.showModal();
    field.select();
  }
}
update();
