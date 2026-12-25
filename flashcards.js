/* ============================================================
   flashcards.js — Flashcard deck builder + flashcard engine
   Academic Command Center (CBSE 2027)
   Depends on: formulas.js (formulasFor), main app globals

   Study modes: All · ★ Starred · Not known · ✓ Known
   Starred cards persist in S.fc.saved and can be studied alone.
   ============================================================ */
(function(){
"use strict";

/* ===== FLASHCARDS ===== */
let FC={sub:"",ch:"__all",filter:"all",deck:[],all:[],idx:0,flipped:false};
let fcRestoring=false;

/* ---------- remembered position (survives reloads) ---------- */
function fcState(){
 const s=window.S;if(!s)return null;
 s.fc=s.fc||{};
 s.fc.last=s.fc.last||{sub:"",ch:"__all",filter:"all",idx:0,key:""};
 return s.fc.last;
}
/* Map a flashcard onto the SAME SRS id scheme the scheduler in index.html uses:
   c:<sub>|<ch>  concept card   f:<sub>|<ch>|<idx>  formula card   k:<sub>|<ch>|<idx>  custom card */
function srsIdForCard(c){
 if(!c||!c.key)return "c:"+FC.sub+"|"+FC.ch;
 const parts=c.key.split("|"), sub=parts[0], ch=parts[1]||"", q=c.q||"";
 const cu=(window.S&&S.fc&&S.fc.custom&&S.fc.custom[sub+"|"+ch])||[];
 const ci=cu.findIndex(function(x){return x.q===q});
 if(ci>=0)return "k:"+sub+"|"+ch+"|"+ci;
 if(q.indexOf("Recall: ")===0){
  const nm=q.slice(8), fs=(window.formulasFor?formulasFor(sub,ch):[]);
  const fi=fs.findIndex(function(f){return f.n===nm});
  if(fi>=0)return "f:"+sub+"|"+ch+"|"+fi;
 }
 return "c:"+sub+"|"+ch;
}
function fcRemember(){
 const st=fcState();if(!st||fcRestoring)return;
 st.sub=FC.sub;st.ch=FC.ch;st.filter=FC.filter;st.idx=FC.idx;
 st.key=(FC.deck&&FC.deck[FC.idx])?FC.deck[FC.idx].key:"";
}
function fcRestore(){
 const st=fcState();if(!st||!st.sub)return;
 if(S.subjects&&S.subjects.indexOf(st.sub)<0)return;
 FC.sub=st.sub;FC.ch=st.ch||"__all";FC.filter=st.filter||"all";
 fcRestoring=true;
 const pills=document.querySelectorAll("#fcPills .pqpill");
 Array.prototype.forEach.call(pills,function(b){b.classList.toggle("on",b.dataset.f===FC.filter)});
 fcChOpts();fcBuild();
 if(st.key){const i=FC.deck.findIndex(function(c){return c.key===st.key});if(i>=0)FC.idx=i}
 fcShow();
 fcRestoring=false;
}

/* ---------- persistence helpers ---------- */
function fcSaved(){const s=window.S;if(!s)return {};s.fc=s.fc||{};s.fc.saved=s.fc.saved||{};return s.fc.saved}
function fcKnown(){const s=window.S;if(!s)return {};s.fc=s.fc||{};s.fc.known=s.fc.known||{};return s.fc.known}

function fcInit(){
 const list=subs();
 if(!list.length){$("#fcSub").innerHTML="";$("#fcCh").innerHTML="";fcList();return}
 $("#fcSub").innerHTML=list.map(function(s){return '<option value="'+s.code+'">'+esc(s.name)+'</option>'}).join("");
 if(!FC.sub||S.subjects.indexOf(FC.sub)<0){
  const st=fcState();
  FC.sub=(st&&st.sub&&S.subjects.indexOf(st.sub)>=0)?st.sub:list[0].code;
 }
 $("#fcSub").value=FC.sub;
 fcChOpts();fcBuild();
}
function fcChOpts(){
 const chs=chaptersOf(FC.sub);
 $("#fcCh").innerHTML='<option value="__all">All chapters ('+chs.length+')</option>'+chs.map(function(c){return '<option value="'+esc(c)+'">'+esc(c)+'</option>'}).join("");
 if(FC.ch!=="__all"&&chs.indexOf(FC.ch)<0)FC.ch="__all";
 $("#fcCh").value=FC.ch;
}
function makeCards(code,ch){
 const base=[
  {q:"What are the core concepts of \u201C"+ch+"\u201D?",a:"Recall the key definitions, laws and derivations from NCERT theory for "+ch+". Say them aloud, then open the book to verify."},
  {q:"Which NCERT exercises define \u201C"+ch+"\u201D?",a:"List the exercise types you must be able to solve, then re-attempt one tough back-exercise from memory."},
  {q:"What PYQ patterns repeat in \u201C"+ch+"\u201D?",a:"Name the question types from the last 10 years (derivation, numerical, 1-markers, case-based) and the usual mark weight."},
  {q:"Exam-hall recall: \u201C"+ch+"\u201D in 60 seconds.",a:"State the formulas, keywords and one common trap for "+ch+" without any notes."}
 ];
 const fm=formulasFor(code,ch).map(function(f){return{q:"Recall: "+f.n,a:f.x+(f.d?"  \u00B7  "+f.d:"")}});
 const cu=((S.fc.custom||{})[code+"|"+ch])||[];
 return base.concat(fm,cu.map(function(x){return{q:x.q,a:x.a}}));
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a}
window.shuffle=shuffle;

/* ---------- build the full deck, then apply the active filter ---------- */
function fcBuild(){
 const chs=FC.ch==="__all"?chaptersOf(FC.sub):[FC.ch];
 FC.all=[];
 chs.forEach(function(ch){makeCards(FC.sub,ch).forEach(function(c){FC.all.push(Object.assign({ch:ch,key:FC.sub+"|"+ch+"|"+c.q},c))})});
 if(S.prefs&&S.prefs.fcOrder==="shuffle")shuffle(FC.all);
 fcApply();
}
function fcApply(){
 const sv=fcSaved(),kn=fcKnown(),f=FC.filter;
 let pool=FC.all;
 if(f==="saved")pool=FC.all.filter(function(c){return sv[c.key]});
 else if(f==="known")pool=FC.all.filter(function(c){return kn[c.key]});
 else if(f==="unknown")pool=FC.all.filter(function(c){return !kn[c.key]});
 FC.deck=pool;
 if(FC.idx>=FC.deck.length)FC.idx=0;
 FC.flipped=false;
 const card=$("#fcCard");if(card)card.classList.remove("flip");
 $("#fcN").textContent=FC.deck.length;
 fcShow();
 if(!fcRestoring)fcRemember();
}

/* ---------- sidebar navigator ---------- */
function fcList(){
 const side=$("#fcSide");
 if(!side)return;
 if(!FC.deck.length){
  const sv=fcSaved();
  let msg="No cards in this selection.";
  if(FC.filter==="saved"&&!Object.keys(sv).length)msg="Nothing starred yet. Hit \u2606 Star card to keep a card here for quick revision.";
  else if(FC.filter==="saved")msg="No starred cards in this chapter. Switch to All cards and star the ones you need.";
  else if(FC.filter==="known")msg="No cards marked known yet.";
  side.innerHTML='<div class="pqsidehead">Cards</div><div class="empty" style="font-size:12px">'+msg+'</div>';
  return;
 }
 const sv=fcSaved(),kn=fcKnown();
 side.innerHTML='<div class="pqsidehead">Cards \u00B7 '+FC.deck.length+'</div>'+FC.deck.map(function(c,i){
  const cur=i===FC.idx;
  let ics="";
  if(sv[c.key])ics+='<span class="fic sv">\u2605</span>';
  if(kn[c.key])ics+='<span class="fic kn">\u2713</span>';
  const label=c.q.length>44?c.q.slice(0,44)+"\u2026":c.q;
  return '<button class="fcitem'+(cur?" on":"")+'" data-i="'+i+'" title="'+esc(c.q)+'">'+
   '<span class="fn">'+(kn[c.key]?"\u2713":(i+1))+'</span>'+
   '<span class="ft">'+esc(label)+'</span>'+ics+'</button>';
 }).join("");
 Array.prototype.forEach.call(side.querySelectorAll(".fcitem"),function(b){
  b.onclick=function(){FC.idx=+b.dataset.i;FC.flipped=false;$("#fcCard").classList.remove("flip");fcShow();fcRemember()};
 });
 const act=side.querySelector(".fcitem.on");
 if(act&&act.scrollIntoView)try{act.scrollIntoView({block:"nearest"})}catch(e){}
}

function fcShow(){
 const card=$("#fcCard");card.classList.remove("flip");FC.flipped=false;
 if(!FC.deck.length){
  $("#fcQ").textContent="No cards here yet. Add one below.";
  $("#fcA").textContent="";$("#fcPos").textContent=0;$("#fcTot").textContent=0;
  $("#fcBar").style.width="0%";$("#fcKno").textContent=0;
  const mk0=$("#fcMark");mk0.classList.remove("known");mk0.innerHTML="\u2713 Mark known";
  const st0=$("#fcStar");st0.classList.remove("on");st0.innerHTML="\u2606 Star card";
  fcList();return;
 }
 const c=FC.deck[FC.idx],sv=fcSaved(),kn=fcKnown();
 $("#fcQ").innerHTML='<span style="display:block;font-size:11px;font-weight:600;color:var(--muted);font-family:var(--f);letter-spacing:.04em;margin-bottom:8px">'+esc(c.ch)+'</span>'+esc(c.q);
 $("#fcA").innerHTML=esc(c.a);
 $("#fcPos").textContent=FC.idx+1;$("#fcTot").textContent=FC.deck.length;
 $("#fcBar").style.width=((FC.idx+1)/FC.deck.length*100)+"%";
 const mk=$("#fcMark");mk.classList.toggle("known",!!kn[c.key]);mk.innerHTML=kn[c.key]?"\u2713 Known":"\u2713 Mark known";
 const st=$("#fcStar");st.classList.toggle("on",!!sv[c.key]);st.innerHTML=sv[c.key]?"\u2605 Starred":"\u2606 Star card";
 $("#fcKno").textContent=FC.all.filter(function(d){return kn[d.key]}).length;
 const pv=$("#fcPrev"),nx=$("#fcNext");
 if(pv)pv.disabled=(FC.idx<=0);
 if(nx)nx.disabled=(FC.idx>=FC.deck.length-1);
 fcSrsSync(c);
 fcList();
}
/* keep the grading row in step with the current card */
function fcSrsSync(c){
 if(!c)return;
 const info=$("#fcSrsInfo");
 if(info&&window.srsLabel&&window.srsGet){
  const e=window.srsGet(srsIdForCard(c)),lb=window.srsLabel(e);
  info.textContent="\u00b7 "+lb.t;
 }
}
/* grade the current card: SM-2 update, XP, log, advance */
function fcGradeCard(g){
 if(!FC.deck.length)return;
 const c=FC.deck[FC.idx];
 const ent=window.srsGrade?window.srsGrade(srsIdForCard(c),g):null;
 S.stats.reviews=(S.stats.reviews||0)+1;
 const xp=g==="again"?3:(g==="good"?10:14);
 touchDay();addXp(xp,document.getElementById(g==="again"?"fcAgain":(g==="good"?"fcGood":"fcEasy")));
 if(window.quest)quest("reviews",1);
 save();checkBadges();hud();
 if(window.renderPlan)window.renderPlan();
 if(ent&&window.srsLabel)toast("Graded "+g+" \u00b7 +"+xp+" XP \u00b7 "+window.srsLabel(ent).t,"brain");
 else toast("Graded "+g+" \u00b7 +"+xp+" XP","brain");
 if(FC.idx<FC.deck.length-1){FC.idx++;fcShow()}
 else{fcShow()}
}

function fcFlip(){
 if(!FC.deck.length)return;
 FC.flipped=!FC.flipped;$("#fcCard").classList.toggle("flip",FC.flipped);
 if(FC.flipped){
  S.stats.flips=(S.stats.flips||0)+1;touchDay();
  S.fc.xp=S.fc.xp||{};
  const c=FC.deck[FC.idx],xk=c.key+"|"+today();
  if(!S.fc.xp[xk]){S.fc.xp[xk]=1;addXp(5,$("#fcCard"));quest("cards",1)}
  save();checkBadges();hud()
 }
}

/* ---------- star / save a card ---------- */
function fcStarToggle(){
 if(!FC.deck.length)return;
 const c=FC.deck[FC.idx],sv=fcSaved();
 if(sv[c.key]){delete sv[c.key];if(window.toast)toast("Star removed","target")}
 else{sv[c.key]=1;if(window.touchDay)touchDay();if(window.toast)toast("Starred for revision \u2605","check")}
 save();fcShow();
}

/* ---------- events ---------- */
$("#fcSub").onchange=function(e){FC.sub=e.target.value;FC.ch="__all";FC.idx=0;fcChOpts();fcBuild()};
$("#fcCh").onchange=function(e){
 FC.ch=e.target.value;FC.idx=0;fcBuild();
 /* on phones the card sits above the chapter list, so jump back up to it */
 try{if(window.matchMedia&&window.matchMedia("(max-width:860px)").matches)window.scrollTo({top:0,behavior:"smooth"})}catch(x){}
};
$("#fcCard").onclick=fcFlip;
$("#fcFlip").onclick=fcFlip;
$("#fcPrev").onclick=function(){if(FC.idx>0){FC.idx--;fcShow();fcRemember()}};
$("#fcNext").onclick=function(){
 if(FC.idx<FC.deck.length-1){FC.idx++;fcShow();fcRemember()}
 else toast("End of deck \u2014 shuffle for more","cards");
};
$("#fcShuf").onclick=function(){shuffle(FC.deck);FC.idx=0;fcShow();fcRemember();toast("Shuffled","cards")};
$("#fcStar").onclick=fcStarToggle;
$("#fcMark").onclick=function(){
 if(!FC.deck.length)return;
 const c=FC.deck[FC.idx],kn=fcKnown();
 if(kn[c.key]){delete kn[c.key];S.stats.known=Math.max(0,(S.stats.known||0)-1)}
 else{kn[c.key]=1;S.stats.known=(S.stats.known||0)+1;touchDay();addXp(15,$("#fcMark"));toast("Marked known \u00B7 +15 XP","check")}
 save();checkBadges();hud();fcShow();
 if(FC.idx<FC.deck.length-1)setTimeout(function(){FC.idx++;fcShow()},260);
};
$("#fcAdd").onclick=function(){
 const q=$("#fcQin").value.trim(),a=$("#fcAin").value.trim();
 if(!q||!a)return toast("Need a question and an answer","bulb");
 if(FC.ch==="__all")return toast("Pick one chapter to add to","bulb");
 const key=FC.sub+"|"+FC.ch;S.fc.custom=S.fc.custom||{};
 S.fc.custom[key]=S.fc.custom[key]||[];S.fc.custom[key].push({q:q,a:a});
 $("#fcQin").value=$("#fcAin").value="";save();fcBuild();addXp(5,$("#fcAdd"));toast("Card added \u00B7 +5 XP","cards");
};
/* grading buttons */
(function(){
 const map={fcAgain:"again",fcGood:"good",fcEasy:"easy"};
 Object.keys(map).forEach(function(id){
  const b=document.getElementById(id);
  if(b)b.onclick=function(){fcGradeCard(map[id])};
 });
})();
/* filter pills */
(function(){
 const wrap=$("#fcPills");if(!wrap)return;
 Array.prototype.forEach.call(wrap.querySelectorAll(".pqpill"),function(b){
  b.onclick=function(){
   Array.prototype.forEach.call(wrap.querySelectorAll(".pqpill"),function(x){x.classList.remove("on")});
   b.classList.add("on");FC.filter=b.dataset.f;FC.idx=0;fcApply();fcRemember();
  };
 });
})();

document.addEventListener("keydown",function(e){
 if($("#v-fc").classList.contains("hidden"))return;
 if(!$("#dlgOv").classList.contains("hidden")||!$("#setOv").classList.contains("hidden"))return;
 if(/input|textarea|select/i.test(document.activeElement.tagName))return;
 if(e.key==="ArrowRight")$("#fcNext").click();
 else if(e.key==="ArrowLeft")$("#fcPrev").click();
 else if(e.key===" "){e.preventDefault();fcFlip()}
 else if(e.key.toLowerCase()==="k")$("#fcMark").click();
 else if(e.key.toLowerCase()==="f")$("#fcStar").click();
});

/* public surface used by the main app */
window.FC=FC;
window.fcInit=fcInit;
window.fcChOpts=fcChOpts;
window.fcBuild=fcBuild;
window.fcShow=fcShow;
window.makeCards=makeCards;
window.fcResetState=function(){FC.sub="";FC.ch="__all";FC.filter="all";FC.deck=[];FC.all=[];FC.idx=0;FC.flipped=false;const s=window.S;if(s&&s.fc)s.fc.last=null};
window.fcRestore=fcRestore;
window.fcRemember=fcRemember;
window.fcGradeCard=fcGradeCard;
})();
