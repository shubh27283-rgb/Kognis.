/* ============================================================
   pyq.js — PYQ Zone (Previous Year Questions · MCQ practice)
   Academic Command Center (CBSE 2027)

   Modes:
     • Mixed  — random MCQs from every chapter of the chosen subject
     • Topic  — MCQs from one chosen chapter only
   Test bank: 20 MCQs across PCM + Accountancy.
   ============================================================ */
(function(){
"use strict";

/* Each item: {s:subject code, ch:chapter, y:year, m:marks, t:type,
   q:question, o:[4 options], k:index of correct option, e:explanation} */
const PYQ_BANK=[
 /* ================= Physics (042) ================= */
 {s:"042",ch:"Electric Charges & Fields",y:2023,m:1,t:"Concept",
  q:"The electric flux through a closed surface enclosing a charge q is independent of:",
  o:["the magnitude of q","the shape and size of the closed surface","the permittivity of the medium","the number of field lines crossing it"],
  k:1,
  e:"By Gauss's law Φ = q_in/ε₀. The flux depends only on the enclosed charge and the medium — never on the shape or size of the Gaussian surface."},
 {s:"042",ch:"Electric Charges & Fields",y:2022,m:1,t:"Numerical",
  q:"Two point charges +4 μC and −4 μC are 20 cm apart in air. The magnitude of the force between them is:",
  o:["3.6 N","7.2 N","1.8 N","0.36 N"],
  k:0,
  e:"F = kq₁q₂/r² = (9×10⁹ × 4×10⁻⁶ × 4×10⁻⁶)/(0.2)² = (9×10⁹ × 16×10⁻¹²)/0.04 = 0.144/0.04 = 3.6 N."},
 {s:"042",ch:"Electrostatic Potential & Capacitance",y:2023,m:1,t:"Concept",
  q:"The work done in moving a charge along an equipotential surface is:",
  o:["maximum","zero","equal to qV","infinite"],
  k:1,
  e:"Potential is constant on an equipotential surface, so ΔV = 0 and W = qΔV = 0. Also, E is always perpendicular to such a surface."},
 {s:"042",ch:"Current Electricity",y:2022,m:1,t:"Numerical",
  q:"A cell of emf 2 V and internal resistance 0.5 Ω is connected across a 3.5 Ω resistor. The terminal voltage is:",
  o:["2.0 V","1.5 V","1.75 V","0.5 V"],
  k:2,
  e:"I = ε/(R+r) = 2/(3.5+0.5) = 0.5 A. Terminal voltage V = ε − Ir = 2 − (0.5)(0.5) = 1.75 V."},
 {s:"042",ch:"Current Electricity",y:2023,m:1,t:"Concept",
  q:"With a rise in temperature, the resistivity of a semiconductor:",
  o:["increases","decreases","remains unchanged","first increases then decreases"],
  k:1,
  e:"In semiconductors, heating releases more electron–hole pairs, so carrier density n rises sharply. Since σ = neμ dominates, resistivity falls (negative temperature coefficient)."},
 {s:"042",ch:"Moving Charges & Magnetism",y:2022,m:1,t:"Concept",
  q:"A charged particle moving parallel to a uniform magnetic field experiences a force of:",
  o:["qvB","zero","qvB sinθ","qvB cosθ"],
  k:1,
  e:"F = qvB·sinθ. When v is parallel to B, θ = 0°, so sinθ = 0 and the force is zero."},
 {s:"042",ch:"Moving Charges & Magnetism",y:2023,m:1,t:"Concept",
  q:"The radius of the circular path of a charged particle in a uniform magnetic field is:",
  o:["mv/qB","qB/mv","mvB/q","qBv/m"],
  k:0,
  e:"The magnetic force provides centripetal force: qvB = mv²/r ⇒ r = mv/qB. Note the time period T = 2πm/qB is independent of speed."},
 {s:"042",ch:"Electromagnetic Induction",y:2023,m:1,t:"Concept",
  q:"Lenz's law is a consequence of the conservation of:",
  o:["charge","momentum","energy","mass"],
  k:2,
  e:"The induced current opposes the change producing it. If it did not, it would reinforce the change and create energy from nothing — so Lenz's law expresses conservation of energy."},
 {s:"042",ch:"Alternating Current",y:2022,m:1,t:"Numerical",
  q:"In a series LCR circuit at resonance, the power factor is:",
  o:["0","0.5","1","infinite"],
  k:2,
  e:"At resonance X_L = X_C, so Z = R and cosφ = R/Z = 1. The circuit behaves as purely resistive and the current is maximum."},
 {s:"042",ch:"Ray Optics & Optical Instruments",y:2023,m:1,t:"Numerical",
  q:"The power of a convex lens of focal length 25 cm is:",
  o:["+4 D","+0.25 D","−4 D","+25 D"],
  k:0,
  e:"P = 1/f (in metres) = 1/0.25 = +4 dioptre. A converging lens has positive power."},
 {s:"042",ch:"Wave Optics",y:2022,m:1,t:"Concept",
  q:"In Young's double-slit experiment, if the separation between the slits is doubled, the fringe width:",
  o:["doubles","halves","becomes four times","remains the same"],
  k:1,
  e:"Fringe width β = λD/d. Since β ∝ 1/d, doubling d halves the fringe width."},
 {s:"042",ch:"Dual Nature of Radiation & Matter",y:2023,m:1,t:"Concept",
  q:"The photoelectric effect establishes the:",
  o:["wave nature of light","particle nature of light","wave nature of electrons","dual nature of matter"],
  k:1,
  e:"Instantaneous emission, a threshold frequency and K_max depending on frequency (not intensity) can only be explained by light as discrete quanta (photons) — the particle nature."},
 {s:"042",ch:"Atoms",y:2022,m:1,t:"Numerical",
  q:"The energy of the electron in the ground state of a hydrogen atom is:",
  o:["−3.4 eV","−13.6 eV","−1.51 eV","+13.6 eV"],
  k:1,
  e:"Eₙ = −13.6/n² eV. For n = 1, E₁ = −13.6 eV. The negative sign shows the electron is bound."},
 {s:"042",ch:"Nuclei",y:2023,m:1,t:"Concept",
  q:"The binding energy per nucleon is maximum for nuclei with mass number around:",
  o:["4","56","120","238"],
  k:1,
  e:"Binding energy per nucleon peaks near A ≈ 56 (iron region) at about 8.8 MeV, which is why fusion of light nuclei and fission of heavy nuclei both release energy."},
 {s:"042",ch:"Semiconductor Electronics",y:2022,m:1,t:"Concept",
  q:"In a p-type semiconductor, the majority charge carriers are:",
  o:["electrons","holes","protons","negative ions"],
  k:1,
  e:"Trivalent doping (B, Al, In) creates electron vacancies — holes — which act as majority carriers. The material itself stays electrically neutral."},

 /* ================= Chemistry (043) ================= */
 {s:"043",ch:"Solutions",y:2023,m:1,t:"Concept",
  q:"Which of the following is a colligative property?",
  o:["Vapour pressure","Osmotic pressure","Viscosity","Surface tension"],
  k:1,
  e:"Colligative properties depend only on the number of solute particles: relative lowering of vapour pressure, elevation of boiling point, depression of freezing point and osmotic pressure."},
 {s:"043",ch:"Electrochemistry",y:2022,m:1,t:"Numerical",
  q:"The molar conductivity of a 0.1 M solution with conductivity 1.2 × 10⁻² S cm⁻¹ is:",
  o:["120 S cm² mol⁻¹","12 S cm² mol⁻¹","1.2 S cm² mol⁻¹","1200 S cm² mol⁻¹"],
  k:0,
  e:"Λm = κ × 1000/C = (1.2×10⁻² × 1000)/0.1 = 12/0.1 = 120 S cm² mol⁻¹."},
 {s:"043",ch:"Chemical Kinetics",y:2023,m:1,t:"Concept",
  q:"For a first-order reaction, the half-life is:",
  o:["directly proportional to initial concentration","inversely proportional to initial concentration","independent of initial concentration","proportional to the square of concentration"],
  k:2,
  e:"For a first-order reaction t½ = 0.693/k, which contains no concentration term — hence it is independent of the initial concentration."},
 {s:"043",ch:"d- & f-Block Elements",y:2022,m:1,t:"Concept",
  q:"The spin-only magnetic moment of a transition metal ion with 3 unpaired electrons is approximately:",
  o:["1.73 BM","2.83 BM","3.87 BM","4.90 BM"],
  k:2,
  e:"μ = √(n(n+2)) BM with n = 3: √(3×5) = √15 ≈ 3.87 BM."},
 {s:"043",ch:"Coordination Compounds",y:2023,m:1,t:"Concept",
  q:"The oxidation state of iron in K₄[Fe(CN)₆] is:",
  o:["+2","+3","+4","0"],
  k:0,
  e:"Let Fe be x: 4(+1) + x + 6(−1) = 0 ⇒ x = +2. So it is Fe(II)."},
 {s:"043",ch:"Haloalkanes & Haloarenes",y:2022,m:1,t:"Concept",
  q:"Which of the following undergoes SN1 reaction most readily?",
  o:["CH₃Cl","CH₃CH₂Cl","(CH₃)₂CHCl","(CH₃)₃CCl"],
  k:3,
  e:"SN1 proceeds via a carbocation intermediate. The tertiary carbocation from (CH₃)₃CCl is the most stable, so it reacts fastest (3° > 2° > 1°)."},
 {s:"043",ch:"Aldehydes, Ketones & Carboxylic Acids",y:2023,m:1,t:"Concept",
  q:"Which reagent gives a positive Tollens' test?",
  o:["Acetone","Benzophenone","Acetaldehyde","Acetic acid"],
  k:2,
  e:"Tollens' reagent (ammoniacal AgNO₃) is oxidised by aldehydes to give a silver mirror. Acetaldehyde is the only aldehyde listed."},
 {s:"043",ch:"Amines",y:2022,m:1,t:"Concept",
  q:"The carbylamine test is given by:",
  o:["primary amines only","secondary amines only","tertiary amines only","all amines"],
  k:0,
  e:"Only primary amines react with CHCl₃ and alcoholic KOH to give the foul-smelling isocyanide (carbylamine). It is a standard test to distinguish 1° amines."},

 /* ================= Mathematics (041) ================= */
 {s:"041",ch:"Matrices",y:2023,m:1,t:"Concept",
  q:"If A is a square matrix such that A² = A, then A is called:",
  o:["involutory","idempotent","nilpotent","orthogonal"],
  k:1,
  e:"A² = A defines an idempotent matrix. (Involutory: A² = I; nilpotent: Aᵏ = O; orthogonal: AAᵀ = I.)"},
 {s:"041",ch:"Determinants",y:2022,m:1,t:"Numerical",
  q:"If A is a 3 × 3 matrix with |A| = 4, then |2A| equals:",
  o:["8","16","32","64"],
  k:2,
  e:"For an n × n matrix, |kA| = kⁿ|A|. Here n = 3, so |2A| = 2³ × 4 = 8 × 4 = 32."},
 {s:"041",ch:"Continuity & Differentiability",y:2023,m:1,t:"Concept",
  q:"The function f(x) = |x| at x = 0 is:",
  o:["continuous and differentiable","continuous but not differentiable","differentiable but not continuous","neither continuous nor differentiable"],
  k:1,
  e:"|x| is continuous at 0 (LHL = RHL = f(0) = 0) but the left derivative is −1 and the right derivative is +1, so it is not differentiable there."},
 {s:"041",ch:"Integrals",y:2022,m:1,t:"Numerical",
  q:"∫ dx/(x² + a²) equals:",
  o:["(1/a) tan⁻¹(x/a) + C","tan⁻¹(x/a) + C","(1/2a) log|(x−a)/(x+a)| + C","sin⁻¹(x/a) + C"],
  k:0,
  e:"This is a standard form: ∫dx/(x² + a²) = (1/a)tan⁻¹(x/a) + C. The log form belongs to ∫dx/(x² − a²)."},
 {s:"041",ch:"Vector Algebra",y:2023,m:1,t:"Concept",
  q:"If a·b = 0 and neither vector is zero, then the vectors are:",
  o:["parallel","antiparallel","perpendicular","equal"],
  k:2,
  e:"a·b = |a||b|cosθ. With non-zero magnitudes, cosθ = 0 ⇒ θ = 90°, so the vectors are perpendicular."},
 {s:"041",ch:"Probability",y:2022,m:1,t:"Numerical",
  q:"If A and B are independent events with P(A) = 0.4 and P(B) = 0.5, then P(A ∩ B) is:",
  o:["0.9","0.2","0.1","0.7"],
  k:1,
  e:"For independent events P(A ∩ B) = P(A)·P(B) = 0.4 × 0.5 = 0.2."},

 /* ================= Accountancy (055) ================= */
 {s:"055",ch:"Accounting Ratios",y:2023,m:1,t:"Numerical",
  q:"Current assets ₹3,00,000 and current liabilities ₹1,50,000. The current ratio is:",
  o:["1:1","2:1","3:1","0.5:1"],
  k:1,
  e:"Current ratio = CA/CL = 3,00,000/1,50,000 = 2:1, which is the ideal benchmark."},
 {s:"055",ch:"Accounting Ratios",y:2022,m:1,t:"Concept",
  q:"The ideal quick ratio is:",
  o:["2:1","1:1","1:2","3:1"],
  k:1,
  e:"Quick ratio = (Current assets − Inventory − Prepaid)/Current liabilities. The accepted ideal is 1:1."},
 {s:"055",ch:"Partnership: Fundamentals",y:2023,m:1,t:"Concept",
  q:"In the absence of a partnership deed, interest on a partner's loan to the firm is allowed at:",
  o:["6% per annum","8% per annum","10% per annum","no interest"],
  k:0,
  e:"Under the Indian Partnership Act 1932, when the deed is silent, interest on a partner's loan is allowed at 6% p.a. (Note: interest on capital is not allowed at all.)"},
 {s:"055",ch:"Accounting for Share Capital",y:2022,m:1,t:"Concept",
  q:"When shares are forfeited, the amount already received is credited to:",
  o:["Share Capital A/c","Calls in Arrears A/c","Share Forfeiture A/c","Capital Reserve A/c"],
  k:2,
  e:"The paid-up amount on forfeited shares is credited to the Share Forfeiture Account. Any balance left after reissue is later transferred to Capital Reserve."}
];

/* ---------- state ---------- */
function pqShuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a}
let PQ={sub:"",mode:"mixed",ch:"__all",filter:"all",deck:[],view:[],idx:0,revealed:false,picked:null};
const PQ_SUBJECTS=["042","043","041","055"];

function pqSubjects(){return (window.subs?subs():[]).filter(function(s){return PQ_SUBJECTS.indexOf(s.code)>=0})}
function pqChapters(code){
 const seen={},out=[];
 PYQ_BANK.forEach(function(q){if(q.s===code&&!seen[q.ch]){seen[q.ch]=1;out.push(q.ch)}});
 return out;
}
function pqS(){return window.S}
function pqMaps(){
 const s=pqS();
 if(!s)return null;
 if(!s.pyq)s.pyq={};
 if(!s.pyq.solved)s.pyq.solved={};
 if(!s.pyq.saved)s.pyq.saved={};
 if(!s.pyq.marked)s.pyq.marked={};
 return s.pyq;
}
function pqKey(q){return q.s+"|"+q.ch+"|"+q.q}

/* ---------- build deck ---------- */
function pqBuild(){
 let pool=PYQ_BANK.filter(function(q){return q.s===PQ.sub});
 if(PQ.mode==="topic"&&PQ.ch!=="__all")pool=pool.filter(function(q){return q.ch===PQ.ch});
 const M=pqMaps(),fs=PQ.filter;
 if(M){
  if(fs==="saved")pool=pool.filter(function(q){return M.saved[pqKey(q)]});
  else if(fs==="marked")pool=pool.filter(function(q){return M.marked[pqKey(q)]});
  else if(fs==="unsolved")pool=pool.filter(function(q){return !M.solved[pqKey(q)]});
 }
 if(PQ.mode==="mixed"||fs!=="all")pool=pqShuffle(pool.slice());
 PQ.view=pool;
 PQ.deck=pool;
 PQ.idx=0;PQ.revealed=false;PQ.picked=null;
 pqRender();
}

/* ---------- side list ---------- */
function pqList(){
 const side=document.getElementById("pqSide");
 if(!side)return;
 if(!PQ.view.length){
  side.innerHTML='<div class="pqsidehead">Questions</div><div class="empty" style="font-size:12px">Nothing here. Try the All filter.</div>';
  return;
 }
 const M=pqMaps();
 side.innerHTML='<div class="pqsidehead">Questions · '+PQ.view.length+'</div>'+PQ.view.map(function(q,i){
  const k=pqKey(q),cur=i===PQ.idx;
  let ics='';
  if(M&&M.saved[k])ics+='<span class="pqic sv">★</span>';
  if(M&&M.marked[k])ics+='<span class="pqic mk">🔖</span>';
  return '<button class="pqitem'+(cur?' on':'')+'" data-i="'+i+'">'+
   '<span class="pn">'+(M&&M.solved[k]?'✓':(i+1))+'</span>'+
   '<span class="pt">'+esc(q.ch)+'</span>'+
   '<span class="py">'+esc(String(q.y))+'</span>'+ics+'</button>';
 }).join("");
 Array.prototype.forEach.call(side.querySelectorAll(".pqitem"),function(b){
  b.onclick=function(){PQ.idx=+b.dataset.i;PQ.revealed=false;PQ.picked=null;pqRender()};
 });
 const act=side.querySelector(".pqitem.on");
 if(act&&act.scrollIntoView)try{act.scrollIntoView({block:"nearest"})}catch(e){}
}

/* ---------- main render ---------- */
function pqRender(){
 const body=document.getElementById("pqBody");
 const total=PQ.view.length;
 document.getElementById("pqTot").textContent=total;
 document.getElementById("pqPos").textContent=total?(PQ.idx+1):0;

 if(!total){
  const M=pqMaps();
  let msg='No MCQs in this selection yet.';
  if(M&&(PQ.filter==="saved"&&!Object.keys(M.saved).length))msg='Nothing saved yet. Hit ★ Save on a question to keep it here for quick revision.';
  if(M&&(PQ.filter==="marked"&&!Object.keys(M.marked).length))msg='No questions marked for later yet. Hit 🔖 Mark on a question.';
  body.innerHTML='<div class="empty">'+msg+'</div>';
  document.getElementById("pqBar").style.width="0%";
  document.getElementById("pqStat").textContent="";
  const _pv=document.getElementById("pqPrev"),_nx=document.getElementById("pqNext");
  if(_pv)_pv.disabled=true; if(_nx)_nx.disabled=true;
  document.getElementById("pqSide")&&pqList();
  return;
 }
 const q=PQ.view[PQ.idx],k=pqKey(q),M=pqMaps();
 const solved=!!M.solved[k],saved=!!M.saved[k],marked=!!M.marked[k];
 const subjName=(window.info&&info(q.s))?info(q.s).name:q.s;
 const letters=["A","B","C","D"];
 const opts=q.o.map(function(txt,i){
   let cls="pqopt";
   if(PQ.revealed){
     if(i===q.k)cls+=" correct";
     else if(i===PQ.picked)cls+=" wrong";
     else cls+=" dim";
   }
   const mark=PQ.revealed&&i===q.k?'<span class="pqmk">✓</span>':(PQ.revealed&&i===PQ.picked?'<span class="pqmk bad">✕</span>':"");
   return '<button class="'+cls+'" data-i="'+i+'" '+(PQ.revealed?"disabled":"")+'>'+
     '<span class="pqlet">'+letters[i]+'</span><span class="pqtxt">'+esc(txt)+'</span>'+mark+'</button>';
 }).join("");
  body.innerHTML=
  '<div class="pqmeta pqmeta2">'+
   '<span class="pqtag t">'+esc(subjName)+'</span>'+
   '<span class="pqtag t">'+esc(q.ch)+'</span>'+
   '<span class="pqtag y">'+esc(String(q.y))+'</span>'+
   '<span class="pqtag m">'+q.m+' mark'+(q.m>1?"s":"")+'</span>'+
   '<span class="pqtag t">'+esc(q.t)+'</span>'+
   (solved?'<span class="pqtag ok">✓ Solved</span>':"")+
  '</div>'+
  '<div class="pqq">'+esc(q.q)+'</div>'+
  '<div class="pqopts">'+opts+'</div>'+
  (PQ.revealed?'<div class="pqa"><div class="pqal">Explanation</div>'+esc(q.e)+'</div>':"")+
  (PQ.revealed&&PQ.picked!==null&&PQ.picked!==q.k?'<div class="pqwarn">You picked '+letters[PQ.picked]+'. Correct answer is '+letters[q.k]+'.</div>':"")+
  '<div class="pqact2">'+
   '<button class="pqbtn sv'+(saved?' on':'')+'" id="aSave">'+(saved?'★ Saved':'☆ Save')+'</button>'+
   '<button class="pqbtn'+(marked?' on':'')+'" id="aMark">'+(marked?'🔖 Marked':'🔖 Mark later')+'</button>'+
   '<button class="pqbtn ok wide'+(solved?'':'')+'" id="aSolved">'+(solved?'✓ Solved':'✓ Mark solved')+'</button>'+
  '</div>';

 Array.prototype.forEach.call(body.querySelectorAll(".pqopt"),function(b){
  b.onclick=function(){pqPick(+b.dataset.i)};
 });
 body.querySelector("#aSave").onclick=pqSaveToggle;
 body.querySelector("#aMark").onclick=pqMarkToggle;
 body.querySelector("#aSolved").onclick=pqSolvedToggle;

 document.getElementById("pqBar").style.width=((PQ.idx+1)/total*100)+"%";
 const solvedN=PQ.view.filter(function(x){return M.solved[pqKey(x)]}).length;
 document.getElementById("pqStat").textContent=solvedN+" solved";
 const pv=document.getElementById("pqPrev"),nx=document.getElementById("pqNext");
 if(pv)pv.disabled=(PQ.idx<=0);
 if(nx)nx.disabled=(PQ.idx>=total-1);
 pqList();
}

/* move through the set; on phones the question sits above the toc, so scroll back up */
function pqGo(d){
 const total=PQ.view.length;
 if(!total)return;
 const n=PQ.idx+d;
 if(n<0||n>total-1){
  if(window.toast)toast(d>0?"End of set \u2014 reshape the filters or reshuffle":"Start of set","target");
  return;
 }
 PQ.idx=n;PQ.revealed=false;PQ.picked=null;pqRender();
 try{if(window.matchMedia&&window.matchMedia("(max-width:860px)").matches){
  const b=document.getElementById("pqBody");
  if(b&&b.scrollIntoView)b.scrollIntoView({block:"start",behavior:"smooth"});
 }}catch(e){}
}

function pqPick(i){
 if(PQ.revealed)return;
 PQ.picked=i;PQ.revealed=true;
 const q=PQ.view[PQ.idx],k=pqKey(q);
 if(!PQ._xpGiven)PQ._xpGiven={};
 if(!PQ._xpGiven[k]){
  PQ._xpGiven[k]=1;
  if(i===q.k){
   if(window.touchDay)touchDay();
   if(window.addXp)addXp(20,document.querySelector(".pqopts"));
   if(window.quest)quest("pyq",1);
   if(window.toast)toast("Correct! +20 XP","check");
  }else{
   if(window.toast)toast("Wrong answer · no XP. Read the explanation.","bulb");
  }
  if(window.save)save();
 }
 pqRender();
}
function pqReveal(){
 if(!PQ.view.length)return;
 if(!PQ.revealed){
  /* Revealing is not answering: no XP. (Previously +2, which rewarded peeking.) */
  PQ.revealed=true;
 }else{
  PQ.revealed=false;PQ.picked=null;
 }
 pqRender();
}
/* save / mark / solved — persistent, visible across sessions */
function pqSaveToggle(){
 const q=PQ.view[PQ.idx],k=pqKey(q),M=pqMaps();
 if(M.saved[k]){delete M.saved[k];if(window.toast)toast("Removed from saved","target")}
 else{M.saved[k]=1;if(window.touchDay)touchDay();if(window.toast)toast("Saved for revision ★","check")}
 if(window.save)save();pqRender();
}
function pqMarkToggle(){
 const q=PQ.view[PQ.idx],k=pqKey(q),M=pqMaps();
 if(M.marked[k]){delete M.marked[k];if(window.toast)toast("Mark removed","target")}
 else{M.marked[k]=1;if(window.touchDay)touchDay();if(window.toast)toast("Marked for later 🔖","check")}
 if(window.save)save();pqRender();
}
function pqSolvedToggle(){
 const q=PQ.view[PQ.idx],k=pqKey(q),M=pqMaps(),S=pqS();
 if(M.solved[k]){
  delete M.solved[k];
  if(S&&S.stats)S.stats.pyq=Math.max(0,(S.stats.pyq||0)-1);
  if(window.toast)toast("Unmarked solved","target");
 }else{
  M.solved[k]=1;
  if(S&&S.stats)S.stats.pyq=(S.stats.pyq||0)+1;
  if(window.touchDay)touchDay();
  if(!PQ._xpGiven)PQ._xpGiven={};
  /* Pay the solve bonus once per question, even if it was already answered correctly. */
  const alreadyPaid=!!PQ._xpGiven[k]||!!PQ._xpGiven["solved|"+k];
  PQ._xpGiven["solved|"+k]=1;
  if(!alreadyPaid){
   if(window.addXp)addXp(25,document.querySelector(".pqact"));
   if(window.quest)quest("pyq",1);
   if(window.toast)toast("Marked solved · +25 XP","check");
  }else if(window.toast)toast("Marked solved","check");
  if(window.checkBadges)checkBadges();
 }
 if(window.save)save();pqRender();
}

function pqSetFilter(x){
 PQ.filter=x;
 Array.prototype.forEach.call(document.querySelectorAll("#pqPills .pqpill"),function(b){
  b.classList.toggle("on",b.dataset.f===x)});
 pqBuild();
}
function pqSubOpts(){
 const list=pqSubjects();
 if(!list.length)return false;
 const sel=document.getElementById("pqSub");
 if(!sel)return false;
 sel.innerHTML=list.map(function(s){return '<option value="'+s.code+'">'+esc(s.name)+'</option>'}).join("");
 if(!PQ.sub||!list.some(function(s){return s.code===PQ.sub}))PQ.sub=list[0].code;
 sel.value=PQ.sub;
 return true;
}
function pqChOpts(){
 const sel=document.getElementById("pqCh");
 if(!sel)return;
 const chs=pqChapters(PQ.sub);
 sel.innerHTML='<option value="__all">All chapters</option>'+chs.map(function(c){
   const n=PYQ_BANK.filter(function(q){return q.s===PQ.sub&&q.ch===c}).length;
   return '<option value="'+esc(c)+'">'+esc(c)+' ('+n+')</option>'}).join("");
 if(PQ.ch!=="__all"&&chs.indexOf(PQ.ch)<0)PQ.ch="__all";
 sel.value=PQ.ch;
 sel.disabled=(PQ.mode!=="topic");
}
function pqInit(){
 const ok=pqSubOpts();
 if(!ok)return;
 pqChOpts();
 pqBuild();
 document.getElementById("pqN").textContent=PYQ_BANK.filter(function(q){return q.s===PQ.sub}).length;
 if(!pqInit._wired){
  pqInit._wired=true;
  document.getElementById("pqSub").onchange=function(e){
   PQ.sub=e.target.value;PQ.ch="__all";pqChOpts();pqBuild();
   document.getElementById("pqN").textContent=PYQ_BANK.filter(function(q){return q.s===PQ.sub}).length;
  };
  document.getElementById("pqCh").onchange=function(e){
   PQ.ch=e.target.value;pqBuild();
   /* on phones the question sits above the chapter list, so jump back up to it */
   try{if(window.matchMedia&&window.matchMedia("(max-width:860px)").matches)window.scrollTo({top:0,behavior:"smooth"})}catch(x){}
  };
  document.getElementById("pqMode").onchange=function(e){PQ.mode=e.target.value;pqChOpts();pqBuild()};
  document.getElementById("pqShuf").onclick=function(){pqBuild();if(window.toast)toast("Reshuffled","target")};
  var _prev=document.getElementById("pqPrev");
  if(_prev)_prev.onclick=function(){pqGo(-1)};
  var _next=document.getElementById("pqNext");
  if(_next)_next.onclick=function(){pqGo(1)};
  /* saved/marked state must survive mode changes: rebuilds read from S, so nothing to add */
  Array.prototype.forEach.call(document.querySelectorAll("#pqPills .pqpill"),function(b){
   b.onclick=function(){pqSetFilter(b.dataset.f)}});
 }
}
function pqBodyInit(){ /* handled inside pqRender */ }
document.addEventListener("keydown",function(e){
 const v=document.getElementById("v-pyq");
 if(!v||v.classList.contains("hidden"))return;
 if(!document.getElementById("dlgOv").classList.contains("hidden"))return;
 if(!document.getElementById("setOv").classList.contains("hidden"))return;
 if(/input|textarea|select/i.test(document.activeElement.tagName))return;
 if(e.key==="ArrowRight"){var _n=document.getElementById("pqNext");if(_n&&!_n.disabled)_n.click();else pqGo(1)}
 else if(e.key==="ArrowLeft"){var _p=document.getElementById("pqPrev");if(_p&&!_p.disabled)_p.click();else pqGo(-1)}
 else if(e.key===" "){e.preventDefault();pqReveal()}
 else if(e.key.toLowerCase()==="s")pqSolvedToggle();
 else if(e.key.toLowerCase()==="f")pqSaveToggle();
 else if(e.key.toLowerCase()==="m")pqMarkToggle();
 else if(/^[1-4]$/.test(e.key)&&!PQ.revealed)pqPick(+e.key-1);
});
/* expose helpers for the TWO-PANE layout hooks */
window.pyqInit=function(){return pqInit()};
window.pyqGo=pqGo;
window.pyqReset=function(){PQ.sub="";PQ.ch="__all";PQ.idx=0;PQ.revealed=false;PQ.picked=null;PQ.view=[];PQ.deck=[]};
})();
