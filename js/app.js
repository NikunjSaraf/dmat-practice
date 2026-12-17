// dMAT Practice Room: views, exam flow, scoring, storage and events
// ===== APP =====
const EXAM_DATE=new Date(2027,0,16);
const SEC={FS:{label:'Figure Sequences',short:'Figures',min:25,n:20},ME:{label:'Mathematical Equations',short:'Equations',min:25,n:20},LS:{label:'Latin Squares',short:'Latin squares',min:25,n:20},GA:{label:'General Academic',short:'General Academic',min:90,n:9}};
// Assumed norms for the ESTIMATE only (no official norm data is published): mean accuracy and spread per section
const NORM={FS:[.50,.20],ME:[.55,.20],LS:[.62,.20],GA:[.55,.17],CORE:[.556,.17]};
const LEVELS20=[...Array(6).fill('easy'),...Array(8).fill('medium'),...Array(6).fill('hard')];
const GEN={FS:genFigure,ME:genEquation,LS:genLatin};
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ord=n=>n+(n%100>=11&&n%100<=13?'th':['th','st','nd','rd'][n%10]||'th');
const mmss=s=>{s=Math.max(0,Math.round(s));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};
const daysLeft=()=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((EXAM_DATE-t)/864e5)};
const Phi=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
function est(key,acc){const [m,s]=NORM[key];const z=(acc-m)/s;return {scaled:Math.max(0,Math.min(200,Math.round(100+35*z))),pct:Math.max(1,Math.min(99,Math.round(Phi(z)*100)))}}

// ----- question building (deterministic from seed) -----
function buildCore(key,seed,levels){return levels.map((lv,i)=>{let q=null,k=0;while(!q&&k<20){q=GEN[key](makeRng(`${seed}|${key}|${i}|${k}`),lv);k++}return q})}
// v3 = current question pools (30 per passage type); v2/v1 = legacy sets kept so older attempts review exactly
function buildGA(seed,n,pool){const r=makeRng(seed+'|GA');
  if(pool==='v3'){const ids=shuffle(r,GA_TPL.map(t=>t.id)).slice(0,n);return ids.map((id,i)=>genPassage(makeRng(`${seed}|GA|${i}`),id))}
  const src=pool==='v2'?GA_V1:GA_V1.slice(0,17);const ids=shuffle(r,src.map(t=>t.id)).slice(0,n);return ids.map((id,i)=>genPassageV1(makeRng(`${seed}|GA|${i}`),id))}
function buildSection(spec){
  const s={key:spec.key,label:SEC[spec.key].label,secs:spec.secs,cur:0,flag:[],ans:[]};
  if(spec.key==='GA'){s.items=buildGA(spec.seed,spec.n,spec.pool);s.qmap=[];s.items.forEach((p,pi)=>p.qs.forEach((q,qi)=>s.qmap.push([pi,qi])))}
  else s.items=buildCore(spec.key,spec.seed,spec.levels);
  return s}
function nQ(s){return s.key==='GA'?s.qmap.length:s.items.length}
function isRight(s,i){const a=s.ans[i];if(a==null)return false;
  if(s.key==='GA'){const [pi,qi]=s.qmap[i];return a===s.items[pi].qs[qi].ans}
  const q=s.items[i];if(s.key==='FS')return Array.isArray(a)&&a[0]===q.answer[0]&&a[1]===q.answer[1];
  if(s.key==='ME')return Number(a)===q.answer;return a===q.answer}
function answered(s,i){const a=s.ans[i];return s.key==='FS'?Array.isArray(a)&&a[0]!=null&&a[1]!=null:a!=null}

// ----- storage: Claude db (per-person, private) with a local copy -----
let DB=null,UID=null,HIST=[],LSTATS={easy:[0,0,0],medium:[0,0,0],hard:[0,0,0]};
const LKEY='dmat.hist.v1',SKEY='dmat.session.v1',TKEY='dmat.latin.v1';
const lget=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
const lset=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
HIST=lget(LKEY)||[];LSTATS=lget(TKEY)||LSTATS;
const setSync=t=>{const e=$('#sync');if(e)e.textContent=t};
async function initDb(){
  const timer=setTimeout(()=>setSync(HIST.length?'Saved on this device':'Saving on this device'),10000);
  try{const db=await claude.use('db'),user=await claude.use('user');
    if(!db||!user){clearTimeout(timer);setSync('Saving on this device');return}
    UID=await user.id();DB=db;
    const snap=await db.collection('data/users/'+UID).get();clearTimeout(timer);
    const remote=[];snap.docs.forEach(d=>{const v=d.data();if(d.id==='latin-stats'){if(v&&v.s)LSTATS=JSON.parse(JSON.stringify(v.s))}else if(v&&v.id)remote.push(JSON.parse(JSON.stringify(v)))});
    const ids=new Set(remote.map(a=>a.id));const localOnly=HIST.filter(a=>!ids.has(a.id));
    HIST=remote.concat(localOnly).sort((a,b)=>a.t-b.t);lset(LKEY,HIST);lset(TKEY,LSTATS);
    for(const a of localOnly)await saveRemote(a);
    setSync('History synced to your account');if(VIEW==='home'||VIEW==='progress')go(VIEW)}
  catch(e){clearTimeout(timer);setSync('Saving on this device')}}
async function saveRemote(a){if(!DB)return;try{await DB.collection('data/users/'+UID).doc(a.id).set(a)}catch(e){setSync('Saved on this device (sync failed)')}}
function saveAttempt(a){HIST.push(a);lset(LKEY,HIST);saveRemote(a)}
let lsSaveT=null;function saveLatin(){lset(TKEY,LSTATS);clearTimeout(lsSaveT);lsSaveT=setTimeout(()=>{if(DB)DB.collection('data/users/'+UID).doc('latin-stats').set({s:LSTATS}).catch(()=>{})},1500)}
if(window.claude&&claude.use)initDb();else setSync('Saving on this device');

// ----- modal -----
function ask(html,ok='OK',cancel='Cancel'){return new Promise(res=>{const m=$('#modal');
  m.innerHTML=`<div class="mdl"><div role="dialog" aria-modal="true"><div>${html}</div><div class="row">${cancel?`<button data-m="0">${cancel}</button>`:''}<button class="pri" data-m="1">${ok}</button></div></div></div>`;
  m.querySelector('[data-m="1"]').focus();
  m.onclick=e=>{const b=e.target.closest('[data-m]');if(!b)return;m.innerHTML='';m.onclick=null;res(b.dataset.m==='1')}})}

// ----- views -----
let VIEW='home',S=null,TICK=null;
function setNav(v){document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('#topbar').style.display=v==='exam'?'none':''}
const ROUTES=['home','trainer','progress','formulas'];
function go(v,arg){VIEW=v;setNav(v);window.scrollTo(0,0);
  if(ROUTES.includes(v)&&location.hash!=='#'+v){try{history.replaceState(null,'','#'+v)}catch(e){}}
  ({home:renderHome,progress:renderProgress,trainer:renderTrainer,results:renderResults,exam:renderExam,formulas:renderFormulas}[v])(arg)}
function renderFormulas(){$('#app').innerHTML=`<div class="wrap fsheet"><h1>General Academic formula sheet</h1>
  <p class="mute">The formulas, worked examples and usual traps for every passage type in this site. Weakest topics first.</p>${FORMULA_HTML}
  <div class="ctas"><button class="pri" data-act="drill" data-k="GA">Practise a General Academic drill</button></div></div>`}
window.addEventListener('hashchange',()=>{const h=location.hash.slice(1);if(ROUTES.includes(h)&&h!==VIEW&&VIEW!=='exam')go(h)});
const fullDone=()=>HIST.filter(a=>a.kind==='full');
function weakest(){const acc={FS:[0,0],ME:[0,0],LS:[0,0],GA:[0,0]};
  HIST.slice(-12).forEach(a=>Object.entries(a.secs||{}).forEach(([k,v])=>{acc[k][0]+=v.c;acc[k][1]+=v.n}));
  const rated=Object.entries(acc).filter(([,v])=>v[1]>0).map(([k,v])=>[k,v[0]/v[1]]).sort((a,b)=>a[1]-b[1]);
  return rated.length?rated[0][0]:'LS'}
function todayPlan(){const d=daysLeft(),w=weakest(),fd=fullDone().length;
  if(d<0)return ['Exam day has passed. Good luck with the results!'];
  if(d===0)return ['Exam day. No new practice: eat, arrive early, trust your routine.'];
  if(d<=2)return ['Light day: 10 easy Latin squares in the trainer to stay sharp.','One 10-question Equations drill.','Sleep early; no full mock.'];
  const lastFull=fullDone().slice(-1)[0],sinceFull=lastFull?Math.floor((Date.now()-lastFull.t)/864e5):99;
  if(sinceFull>=3||fd===0)return [`Full exam simulation (mock ${fd+1}): 3 h 50 min including the break. Do it at the time of day your exam starts.`,'Afterwards: review every wrong answer in the results page.','No extra drills today.'];
  return [`Latin trainer: 15 grids (start medium, then hard).`,`Timed ${SEC[w].label} drill: your weakest section recently.`,'One General Academic drill of 3 passages (30 min).','Skim the explanations of yesterday\'s mistakes.']}
function renderHome(){
  const d=daysLeft(),fd=fullDone(),next=fd.length+1,last=fd.slice(-1)[0];
  const tl=[['FS',25],['ME',25],['LS',25],['BR',30],['GA',90]];
  const sess=lget(SKEY);
  $('#app').innerHTML=`<div class="wrap">
  <section class="hero">
   <div><h1>Practise like it is 16 January</h1>
    <div class="count">${Math.max(d,0)}<small>days to your dMAT</small></div>
    <p class="mute">Each full mock runs the real order and clock: three 25-minute Core subtests, a 30-minute break, then 90 minutes of General Academic. Questions are freshly generated for every mock number.</p>
    <div class="ctas">${sess?`<button class="pri" data-act="resume">Resume unfinished test</button>`:''}
     <button class="${sess?'':'pri'}" data-act="full" data-n="${next}">Start full mock ${next}</button>
     <button data-act="trainer">Latin squares trainer</button><button data-act="formulas">Formula sheet</button></div>
    ${last?`<p class="small mute" style="margin-top:14px">Last full mock: ${new Date(last.t).toLocaleDateString('en-GB',{day:'numeric',month:'short'})} · estimated total <b>${last.total}</b>/400 · core ${last.core}, GA ${last.ga}</p>`:''}
   </div>
   <div class="tl" aria-label="Exam day timeline">${tl.map(([k,m])=>k==='BR'?`<div class="tlrow"><span>Break</span><span class="tlbar brk" style="width:${m/90*100}%"></span><span>${m} min</span></div>`:
     `<button class="tlrow" data-act="drill" data-k="${k}" title="Drill ${SEC[k].label}"><span>${SEC[k].label}</span><span class="tlbar" style="width:100%"><b style="width:${m/90*100}%"></b></span><span>${m} min</span></button>`).join('')}
    <p class="small mute">Tap a section to drill it on its own.</p></div>
  </section>
  <div class="grid3">
   <div class="card"><h3>Today's plan</h3><ul class="plan">${todayPlan().map(x=>`<li>${x}</li>`).join('')}</ul></div>
   <div class="card"><h3>Section drill</h3><p class="small mute">Same timing as the exam (75 s per Core question, about 10 min per General Academic passage).</p>
    <div class="row"><select id="dk" aria-label="Section">${Object.keys(SEC).map(k=>`<option value="${k}" ${k===weakest()?'selected':''}>${SEC[k].label}</option>`).join('')}</select>
     <select id="dn" aria-label="Length"><option value="10">Short</option><option value="20" selected>Full length</option></select></div>
    <div class="row"><select id="dl" aria-label="Difficulty"><option value="mix">Exam mix</option><option value="easy">Easy</option><option value="medium">Medium</option><option value="hard">Hard</option></select>
     <button class="pri" data-act="drillgo">Start drill</button></div></div>
   <div class="card"><h3>Pick any mock</h3><p class="small mute">Mocks 1–60 are fixed sets, so you can retake one later and compare. ${fd.length} completed so far.</p>
    <div class="row"><input id="mn" type="number" min="1" max="60" value="${next}" inputmode="numeric" style="width:90px" aria-label="Mock number"><button data-act="fullpick">Start this mock</button></div></div>
  </div>
  <p class="note">Score estimates use an assumed spread of test-taker results: the real dMAT converts your correct answers to 0–200 per module against everyone who sat the exam, and those norms are not published. Treat the percentile as a rough guide and track the trend.</p>
  </div>`}

function startSession(kind,specs,meta){
  S={kind,meta,specs,t0:Date.now(),secIdx:0,phase:'sec',sections:[]};
  openSection();}
function openSection(){
  const spec=S.specs[S.secIdx];
  if(spec.key==='BR'){S.phase='break';S.breakEnds=Date.now()+spec.secs*1000;persist();go('exam');return}
  S.phase='sec';const sec=buildSection(spec);sec.ends=Date.now()+sec.secs*1000;S.sections[S.secIdx]=sec;persist();go('exam')}
function persist(){if(!S)return;const lite={...S,sections:S.sections.map(s=>s&&{key:s.key,secs:s.secs,ends:s.ends,cur:s.cur,flag:s.flag,ans:s.ans,done:s.done,left:s.left})};lset(SKEY,lite)}
function resume(){const L=lget(SKEY);if(!L)return go('home');S=L;
  S.sections=L.sections.map((s,i)=>{if(!s)return s;const spec=L.specs[i];const full=buildSection(spec);return Object.assign(full,s)});
  if(S.phase==='sec'&&!S.sections[S.secIdx])openSection();else go('exam')}
function fullSpecs(n){const seed='mock-'+n;return [
  {key:'FS',secs:25*60,seed,levels:LEVELS20},{key:'ME',secs:25*60,seed,levels:LEVELS20},{key:'LS',secs:25*60,seed,levels:LEVELS20},
  {key:'BR',secs:30*60},{key:'GA',secs:90*60,seed,n:9,pool:'v3'}]}
function drillSpec(k,n,lv){const seed='drill-'+Date.now();
  if(k==='GA'){const p=n>=20?9:3;return [{key:'GA',secs:p*10*60,seed,n:p,pool:'v3'}]}
  const levels=lv==='mix'?(n===20?LEVELS20:[...Array(3).fill('easy'),...Array(4).fill('medium'),...Array(3).fill('hard')]):Array(n).fill(lv);
  return [{key:k,secs:n*75,seed,levels}]}

// ----- exam rendering -----
function renderExam(){clearInterval(TICK);
  if(S.phase==='break'){
    $('#app').innerHTML=`<div class="wrap" style="max-width:720px;text-align:center;padding-top:60px"><h1>Break</h1><div class="count" id="bclock">--:--</div>
     <p class="mute">The real exam has a 30-minute break before the General Academic module. Stand up, drink water, look away from the screen.</p>
     <div class="ctas" style="justify-content:center"><button class="pri" data-act="endbreak">Start General Academic now</button></div></div>`;
    const tick=()=>{const left=(S.breakEnds-Date.now())/1000;const c=$('#bclock');if(c)c.textContent=mmss(left);if(left<=0){clearInterval(TICK);endBreak()}};tick();TICK=setInterval(tick,1000);return}
  const s=S.sections[S.secIdx],n=nQ(s),total=S.specs.filter(x=>x.key!=='BR').length,num=S.specs.slice(0,S.secIdx+1).filter(x=>x.key!=='BR').length;
  const pages=s.key==='GA'?s.items.length:n;
  const palBtn=i=>{let a,f;if(s.key==='GA'){const qs=s.qmap.map((m,j)=>[m,j]).filter(([m])=>m[0]===i);a=qs.every(([,j])=>answered(s,j));f=s.flag[i]}else{a=answered(s,i);f=s.flag[i]}
    return `<button data-act="goto" data-i="${i}" class="${a?'a':''} ${f?'f':''} ${i===s.cur?'cur':''}" aria-label="${s.key==='GA'?'Passage':'Question'} ${i+1}${a?', answered':''}${f?', flagged':''}">${s.key==='GA'?'P':''}${i+1}</button>`};
  const answeredCount=[...Array(n).keys()].filter(i=>answered(s,i)).length;
  $('#app').innerHTML=`<div class="xbar"><h2>${s.label} <span class="mute small">· part ${num} of ${total} · <span id="acount">${answeredCount}</span>/${n} answered</span></h2><div class="clock" id="clock" aria-live="off">--:--</div></div>
   <div class="pal">${[...Array(pages).keys()].map(palBtn).join('')}</div>
   <div class="work" id="work">${renderItem(s,s.cur,false)}</div>
   <div class="xfoot"><button data-act="prev" ${s.cur===0?'disabled':''}>Back</button><button data-act="flag">${s.flag[s.cur]?'Unflag':'Flag for review'}</button>
    <button data-act="next" ${s.cur>=pages-1?'disabled':''} class="pri">Next</button><button data-act="endsec">${S.secIdx===S.specs.length-1?'Finish test':'End section'}</button></div>`;
  const tick=()=>{const left=(s.ends-Date.now())/1000;const c=$('#clock');if(c){c.textContent=mmss(left);c.classList.toggle('low',left<300)}if(left<=0){clearInterval(TICK);endSection(true)}};
  tick();TICK=setInterval(tick,1000)}
function renderItem(s,i,review){
  if(s.key==='GA')return renderGA(s,i,review);
  const q=s.items[i],a=s.ans[i];
  if(s.key==='FS')return renderFS(q,a,i,review);
  if(s.key==='ME')return renderME(q,a,i,review);
  return renderLS(q,a,i,review,s)}
function renderFS(q,a,i,review){a=a||[null,null];
  const set=(k)=>`<div class="optset"><h3>Matrix ${k+5}</h3><div class="optrow">${q.opts[k].map((f,j)=>{
    let c=a[k]===j?'sel':'';if(review){if(j===q.answer[k])c='ok';else if(a[k]===j)c='bad'}
    return `<button class="opt ${c}" ${review?'disabled':''} data-act="fs" data-i="${i}" data-k="${k}" data-j="${j}" aria-label="Option ${j+1} for matrix ${k+5}">${fsSvg(f)}<span class="small">Option ${j+1}</span></button>`}).join('')}</div></div>`;
  return `${review?'':`<p class="instr">Question ${i+1}. The four matrices follow fixed rules. Choose the matrix that comes 5th and the one that comes 6th.</p>`}
   <div class="seq">${q.frames.map((f,k)=>`<div class="mxw">${fsSvg(f)}Matrix ${k+1}</div>`).join('')}</div>
   <div class="opts">${set(0)}${set(1)}</div>
   ${review?`<div class="exp"><b>Rules</b><ul class="steps">${q.rules.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}`}
function renderME(q,a,i,review){
  return `${review?'':`<p class="instr">Question ${i+1}. Every letter stands for a whole number from 1 to 20.</p>`}
   <div class="eqs">${q.eqs.map(e=>`<div>${e}</div>`).join('')}</div>
   <div class="ask">What is <b>${q.target}</b>?</div>
   <div class="nums">${[...Array(20).keys()].map(k=>{const v=k+1;let c=Number(a)===v?'sel':'';if(review){if(v===q.answer)c='ok';else if(Number(a)===v)c='bad'}
     return `<button class="${c}" ${review?'disabled':''} data-act="me" data-i="${i}" data-v="${v}">${v}</button>`}).join('')}</div>
   ${review?`<div class="exp"><b>Solution</b><ul class="steps">${q.expl.map(x=>`<li>${x}</li>`).join('')}</ul></div>`:''}`}
function lsGridHtml(q,opts){const sc=opts.scratch||{},hl=opts.hl||[],dp=opts.dp||[];
  return `<div class="lsg" role="grid" aria-label="Latin square">${q.grid.map((v,k)=>{
    if(k===q.target)return `<button class="q" ${opts.static?'disabled':''} aria-label="Marked cell">${opts.reveal!=null?LET[opts.reveal]:'?'}</button>`;
    if(v>=0)return `<button disabled class="${hl.includes(k)?'hl':''} ${dp.includes(k)?'dp':''}" aria-label="${LET[v]}">${LET[v]}</button>`;
    const s=sc[k];return `<button class="sc ${hl.includes(k)?'hl':''} ${dp.includes(k)?'dp':''}" ${opts.static?'disabled':''} data-act="lsc" data-c="${k}" aria-label="Empty cell, scratch ${s!=null?LET[s]:'none'}">${s!=null?LET[s]:''}</button>`}).join('')}</div>`}
function renderLS(q,a,i,review,s){
  const sc=(s&&s.scratch&&s.scratch[i])||{};
  return `${review?'':`<p class="instr">Question ${i+1}. Each row and each column contains A, B, C, D and E exactly once. Which letter belongs in the marked cell? Tap empty cells to pencil in scratch letters.</p>`}
   <div class="lsw"><div>${lsGridHtml(q,{scratch:sc,static:review})}</div>
   <div><div class="lets">${[0,1,2,3,4].map(v=>{let c=a===v?'sel':'';if(review){if(v===q.answer)c='ok';else if(a===v)c='bad'}
     return `<button class="${c}" ${review?'disabled':''} data-act="ls" data-i="${i}" data-v="${v}">${LET[v]}</button>`}).join('')}</div>
   ${review?`<div class="exp"><b>Deduction chain</b><ol class="steps">${q.steps.map(st=>`<li>${lsExplain(st)}</li>`).join('')}</ol></div>`:'<p class="small mute" style="margin-top:14px">Keyboard: press A–E to answer, ← → to move.</p>'}</div></div>`}
function renderGA(s,pi,review){const p=s.items[pi];
  const base=s.qmap.findIndex(m=>m[0]===pi);
  return `<p class="instr">${review?'':`Passage ${pi+1} of ${s.items.length} · ${esc(p.area)}. Use the text for all related questions. Choose one of four answers each.`}</p>
  <div class="gaw"><div class="passage"><h3>${esc(p.title)}</h3>${p.html}</div>
  <div>${p.qs.map((q,qi)=>{const gi=base+qi,a=s.ans[gi];
    return `<div class="gq"><h4>${qi+1}. ${q.q}</h4>${q.opts.map((o,j)=>{let c='';if(review){if(j===q.ans)c='ok';else if(a===j)c='bad'}
      return `<label class="${c}"><input type="radio" name="g${gi}" ${a===j?'checked':''} ${review?'disabled':''} data-act="ga" data-i="${gi}" data-v="${j}"><span>${o}</span></label>`}).join('')}
      ${review?`<div class="exp small">${q.exp}</div>`:''}</div>`}).join('')}</div></div>`}

async function endSection(auto){
  const s=S.sections[S.secIdx];
  if(!auto){const n=nQ(s),un=[...Array(n).keys()].filter(i=>!answered(s,i)).length;
    const ok=await ask(`<h3>End ${s.label}?</h3><p>${un?`${un} question${un>1?'s are':' is'} still unanswered. There is no negative marking, so a guess can only help. `:''}You cannot return to this section.</p>`,'End section','Keep working');if(!ok)return}
  clearInterval(TICK);s.done=true;s.left=Math.max(0,Math.round((s.ends-Date.now())/1000));
  if(S.secIdx<S.specs.length-1){S.secIdx++;if(auto)await ask(`<h3>Time is up</h3><p>${s.label} has ended. The next part starts now.</p>`,'Continue',null);openSection()}
  else finishSession()}
function endBreak(){S.secIdx++;openSection()}
function finishSession(){
  const secs={};S.sections.forEach(s=>{if(!s)return;const n=nQ(s);let c=0;for(let i=0;i<n;i++)if(isRight(s,i))c++;secs[s.key]={c,n,used:s.secs-(s.left||0)}});
  const a={id:'a'+Date.now().toString(36),t:Date.now(),kind:S.kind,meta:S.meta,secs,specs:S.specs,answers:S.sections.map(s=>s&&{key:s.key,ans:s.ans})};
  if(S.kind==='full'){const coreAcc=(secs.FS.c/secs.FS.n+secs.ME.c/secs.ME.n+secs.LS.c/secs.LS.n)/3,ga=secs.GA.c/secs.GA.n;
    const ec=est('CORE',coreAcc),eg=est('GA',ga);a.core=ec.scaled;a.ga=eg.scaled;a.total=ec.scaled+eg.scaled;a.pct=est('CORE',(coreAcc+ga)/2).pct}
  saveAttempt(a);lset(SKEY,null);const done=S;S=null;go('results',{a,sess:done})}

// ----- results & review -----
let RV=null;
function rebuildFromAttempt(a){return {sections:a.specs.map((spec,i)=>{if(spec.key==='BR')return null;const s=buildSection(spec);s.ans=(a.answers[i]&&a.answers[i].ans)||[];return s})}}
function renderResults(arg){
  const a=arg.a,sess=arg.sess||rebuildFromAttempt(a);RV={a,sess,filter:'wrong'};
  const rows=Object.entries(a.secs).map(([k,v])=>{const acc=v.c/v.n,e=est(k,acc);return `<tr><td>${SEC[k].label}</td><td class="n">${v.c} / ${v.n}</td><td class="n">${Math.round(acc*100)}%</td><td class="n">${mmss(v.used)}</td><td class="n">~${e.scaled}</td><td class="n">~${ord(e.pct)}</td></tr>`}).join('');
  $('#app').innerHTML=`<div class="wrap"><h1>${a.kind==='full'?`Mock ${a.meta.n} results`:`${SEC[Object.keys(a.secs)[0]].label} drill results`}</h1>
   <p class="mute">${new Date(a.t).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})}</p>
   ${a.kind==='full'?`<div class="score"><div class="card"><div class="mute small">Estimated total</div><div class="big">${a.total}<span class="mute" style="font-size:22px"> / 400</span></div></div>
    <div class="card"><div class="mute small">Core module (est.)</div><div class="big">${a.core}</div><div class="small mute">of 200, mean 100</div></div>
    <div class="card"><div class="mute small">General Academic (est.)</div><div class="big">${a.ga}</div><div class="small mute">of 200, mean 100</div></div>
    <div class="card"><div class="mute small">Estimated percentile</div><div class="big">~${ord(a.pct)}</div><div class="small mute">share of test-takers at or below you</div></div></div>`:''}
   <div class="scroll"><table class="tbl"><thead><tr><th>Section</th><th class="n">Correct</th><th class="n">Accuracy</th><th class="n">Time used</th><th class="n">Est. score</th><th class="n">Est. pct.</th></tr></thead><tbody>${rows}</tbody></table></div>
   <p class="note">Estimates assume typical accuracy of about 50–60% per section; the real conversion depends on everyone who sits your exam.</p>
   <h2 style="margin-top:32px">Review</h2>
   <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button data-act="rvf" data-f="wrong" class="pri">Wrong and skipped</button><button data-act="rvf" data-f="all">All questions</button><button data-act="home">Back to home</button><button data-act="formulas">Formula sheet</button></div>
   <div class="rv" id="rv"></div></div>`;
  drawReview()}
function drawReview(){const {sess,filter}=RV;let h='';
  sess.sections.forEach(s=>{if(!s)return;const n=nQ(s);const idx=[...Array(n).keys()].filter(i=>filter==='all'||!isRight(s,i));
    h+=`<h3 style="margin-top:22px">${s.label} <span class="mute small">${idx.length} shown</span></h3>`;
    if(s.key==='GA'){const ps=[...new Set(idx.map(i=>s.qmap[i][0]))];
      h+=ps.map(pi=>{const qn=s.items[pi].qs.length,base=s.qmap.findIndex(m=>m[0]===pi);let c=0;for(let j=0;j<qn;j++)if(isRight(s,base+j))c++;
        return `<details><summary><b>P${pi+1}</b> ${esc(s.items[pi].title)} <span class="pill ${c===qn?'g':'w'}">${c}/${qn}</span></summary><div data-rv="GA|${pi}"></div></details>`}).join('')}
    else h+=idx.map(i=>`<details><summary><b>Q${i+1}</b> <span class="pill">${s.items[i].level}</span> <span class="pill ${isRight(s,i)?'g':'w'}">${isRight(s,i)?'correct':answered(s,i)?'wrong':'skipped'}</span></summary><div data-rv="${s.key}|${i}"></div></details>`).join('')});
  $('#rv').innerHTML=h||'<p>Nothing to review: every answer was right.</p>'}
document.addEventListener('toggle',e=>{const d=e.target;if(d.tagName!=='DETAILS'||!d.open)return;const box=d.querySelector('[data-rv]');if(!box||box.innerHTML)return;
  const [k,i]=box.dataset.rv.split('|');const s=RV.sess.sections.find(x=>x&&x.key===k);box.innerHTML=renderItem(s,Number(i),true)},true);

// ----- progress -----
function renderProgress(){
  const fd=fullDone(),drills=HIST.filter(a=>a.kind!=='full');
  const acc={FS:[0,0],ME:[0,0],LS:[0,0],GA:[0,0]};HIST.forEach(a=>Object.entries(a.secs||{}).forEach(([k,v])=>{acc[k][0]+=v.c;acc[k][1]+=v.n}));
  const lt=LSTATS;
  $('#app').innerHTML=`<div class="wrap"><h1>${fd.length?`Estimated total: ${fd.slice(-1)[0].total} / 400`:'Your progress'}</h1>
   <p class="mute">${fd.length} full mock${fd.length===1?'':'s'} · ${drills.length} drill${drills.length===1?'':'s'} · ${Math.max(daysLeft(),0)} days left</p>
   ${fd.length>=1?`<div class="card" style="margin:16px 0"><h3>Full mocks, estimated total (0–400)</h3><div class="fig" id="ch"><svg id="chs"></svg></div></div>`:'<div class="card" style="margin:16px 0"><p>Finish your first full mock to see the score trend here.</p><button class="pri" data-act="full" data-n="1">Start full mock 1</button></div>'}
   <div class="grid3" style="margin-top:0">${Object.keys(SEC).map(k=>{const [c,n]=acc[k];const p=n?Math.round(c/n*100):null;
     return `<div class="card"><h3>${SEC[k].label}</h3><div class="big" style="font-size:40px">${p==null?'–':p+'%'}</div><div class="meter"><b style="width:${p||0}%"></b></div><p class="small mute">${n?`${c} of ${n} correct, all attempts`:'No attempts yet'}</p></div>`}).join('')}
    <div class="card"><h3>Latin trainer</h3>${['easy','medium','hard'].map(l=>{const [n,c,t]=lt[l];return `<p class="small" style="margin:6px 0">${l[0].toUpperCase()+l.slice(1)}: <b>${n?Math.round(c/n*100)+'%':'–'}</b> of ${n} · avg ${n?Math.round(t/n)+' s':'–'}</p>`}).join('')}<p class="small mute">Exam pace is 75 s per grid.</p></div></div>
   <h2 style="margin-top:30px">History</h2>
   ${HIST.length?`<div class="scroll"><table class="tbl"><thead><tr><th>Date</th><th>Test</th><th class="n">Figures</th><th class="n">Equations</th><th class="n">Latin</th><th class="n">GA</th><th class="n">Est. total</th><th></th></tr></thead><tbody>
   ${HIST.slice().reverse().map(a=>{const c=k=>a.secs&&a.secs[k]?`${Number(a.secs[k].c)}/${Number(a.secs[k].n)}`:'';
     return `<tr><td>${new Date(Number(a.t)).toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</td><td>${a.kind==='full'?'Mock '+Number(a.meta&&a.meta.n):'Drill'}</td><td class="n">${c('FS')}</td><td class="n">${c('ME')}</td><td class="n">${c('LS')}</td><td class="n">${c('GA')}</td><td class="n">${a.total!=null?Number(a.total):''}</td><td><button data-act="open" data-id="${esc(a.id)}">Review</button></td></tr>`}).join('')}</tbody></table></div>`:'<p class="mute">No attempts yet.</p>'}
  </div>`;
  if(fd.length){const s=$('#chs');const draw=()=>{const W=s.clientWidth,H=s.clientHeight;if(!W)return;const p={l:44,r:16,t:16,b:30};const pts=fd.map(a=>Number(a.total));
    const x=i=>p.l+(pts.length===1?(W-p.l-p.r)/2:i*(W-p.l-p.r)/(pts.length-1)),y=v=>p.t+(1-v/400)*(H-p.t-p.b);
    let h='';[0,100,200,300,400].forEach(v=>{h+=`<line x1="${p.l}" x2="${W-p.r}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" stroke-opacity=".12"/><text x="${p.l-8}" y="${y(v)+4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".6">${v}</text>`});
    h+=`<polyline fill="none" stroke="var(--acc)" stroke-width="2.5" points="${pts.map((v,i)=>x(i)+','+y(v)).join(' ')}"/>`;
    pts.forEach((v,i)=>{h+=`<circle cx="${x(i)}" cy="${y(v)}" r="5" fill="var(--acc)"/><text x="${x(i)}" y="${y(v)-10}" text-anchor="middle" font-size="12" fill="currentColor">${v}</text>`;if(W>520||i===pts.length-1||i===0)h+=`<text x="${x(i)}" y="${H-8}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".6">M${Number(fd[i].meta.n)}</text>`});
    s.innerHTML=h};const ro=new ResizeObserver(draw);ro.observe(s);draw()}}

// ----- Latin trainer -----
let TR={level:'medium',q:null,ans:null,t0:0,scratch:{},hint:0,seed:0};
function trNew(){TR.seed++;let q=null,k=0;while(!q)q=genLatin(makeRng('tr'+Date.now()+'|'+TR.seed+'|'+(k++)),TR.level);TR.q=q;TR.ans=null;TR.t0=Date.now();TR.scratch={};TR.hint=0;renderTrainer()}
function renderTrainer(){if(!TR.q){trNew();return}
  const q=TR.q,done=TR.ans!=null,st=LSTATS[TR.level];
  const hs=q.steps.slice(0,TR.hint),last=hs[hs.length-1];
  const dp=last?last.deps.filter(x=>x!=null):[];const hl=hs.map(x=>x.cell);
  const scr={...TR.scratch};hs.forEach(x=>{if(x.cell!==q.target)scr[x.cell]=x.val});
  $('#app').innerHTML=`<div class="wrap"><h1>Latin squares trainer</h1>
   <p class="mute">Find the letter for the marked cell. Each row and column holds A–E exactly once. Stop as soon as the marked cell is decided: filling the whole grid wastes time.</p>
   <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0">${['easy','medium','hard'].map(l=>`<button data-act="trl" data-l="${l}" class="${TR.level===l?'pri':''}">${l[0].toUpperCase()+l.slice(1)}</button>`).join('')}
    <span class="pill" style="align-self:center">${st[0]} done · ${st[0]?Math.round(st[1]/st[0]*100):0}% right · avg ${st[0]?Math.round(st[2]/st[0]):0} s</span></div>
   <div class="lsw"><div>${lsGridHtml(q,{scratch:scr,hl,dp,reveal:done?q.answer:null,static:done})}<p class="small mute">Tap an empty cell to cycle a scratch letter. Yellow: cells deduced by hints. Blue: the cells that justify the latest hint.</p></div>
   <div><div class="lets">${[0,1,2,3,4].map(v=>{let c='';if(done){if(v===q.answer)c='ok';else if(v===TR.ans)c='bad'}return `<button class="${c}" ${done?'disabled':''} data-act="trans" data-v="${v}">${LET[v]}</button>`}).join('')}</div>
    <div class="row" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:16px">${done?'<button class="pri" data-act="trnext">Next grid</button>':`<button data-act="trhint" ${TR.hint>=q.steps.length?'disabled':''}>Hint (${TR.hint}/${q.steps.length})</button><button data-act="trshow">Show solution</button>`}</div>
    ${done?`<p style="margin-top:14px"><b>${TR.ans===q.answer?'Correct':'Not quite'}</b> · ${Math.round(TR.time)} s</p>`:''}
    ${(done||TR.hint)?`<div class="exp"><b>${done?'Full deduction chain':'Hints so far'}</b><ol class="steps">${(done?q.steps:hs).map(s=>`<li>${lsExplain(s)}</li>`).join('')}</ol></div>`:''}
    <div class="note">Method: 1) Look at the marked cell's row and column together, strike out letters already there. 2) If more than one letter is left, find a cell in the same row or column that is forced, fill it, and repeat. 3) Also check where a missing letter can go in a row: if only one cell is possible, it goes there.</div>
   </div></div></div>`}

// ----- events -----
document.addEventListener('click',async e=>{const b=e.target.closest('[data-act]');if(!b)return;const d=b.dataset,act=d.act;
  if(act==='home')return go('home');if(act==='formulas')return go('formulas');
  if(act==='ftoc'){const t=document.getElementById(d.t);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});return}if(act==='progress')return go('progress');if(act==='trainer')return go('trainer');
  if(act==='resume')return resume();
  if(act==='full'||act==='fullpick'){if(lget(SKEY)&&!(await ask('<h3>Discard the unfinished test?</h3><p>Starting a new test replaces the one in progress.</p>','Discard and start')))return;
    const n=act==='full'?Number(d.n):Math.max(1,Math.min(60,Number($('#mn').value)||1));
    const ok=await ask(`<h3>Full mock ${n}</h3><p>About 3 h 50 min: Figure Sequences, Mathematical Equations and Latin Squares (25 min each), a 30-min break, then General Academic (90 min). The clock keeps running if you leave the page.</p>`,'Start');if(ok)startSession('full',fullSpecs(n),{n});return}
  if(act==='drill'||act==='drillgo'){const k=act==='drill'?d.k:$('#dk').value,n=act==='drill'?20:Number($('#dn').value),lv=act==='drill'?'mix':$('#dl').value;
    if(lget(SKEY)&&!(await ask('<h3>Discard the unfinished test?</h3>','Discard and start')))return;startSession('drill',drillSpec(k,n,lv),{k});return}
  if(act==='open'){const a=HIST.find(x=>x.id===d.id);if(a)go('results',{a});return}
  if(act==='rvf'){RV.filter=d.f;document.querySelectorAll('[data-act=rvf]').forEach(x=>x.classList.toggle('pri',x===b));drawReview();return}
  if(act==='endbreak')return endBreak();
  // trainer
  if(act==='trl'){TR.level=d.l;return trNew()}if(act==='trnext')return trNew();
  if(act==='trhint'){TR.hint++;return renderTrainer()}
  if(act==='trans'||act==='trshow'){const v=act==='trans'?Number(d.v):-1;TR.ans=v;TR.time=(Date.now()-TR.t0)/1000;const st=LSTATS[TR.level];st[0]++;if(v===TR.q.answer&&TR.hint===0)st[1]++;st[2]+=Math.min(TR.time,600);saveLatin();return renderTrainer()}
  if(act==='lsc'&&VIEW==='trainer'){const c=Number(d.c),cur=TR.scratch[c];TR.scratch[c]=cur==null?0:cur>=4?undefined:cur+1;if(TR.scratch[c]===undefined)delete TR.scratch[c];return renderTrainer()}
  // exam
  if(!S||VIEW!=='exam')return;const s=S.sections[S.secIdx];
  if(act==='goto'){s.cur=Number(d.i);persist();return renderExam()}
  if(act==='prev'){s.cur=Math.max(0,s.cur-1);persist();return renderExam()}
  if(act==='next'){s.cur++;persist();return renderExam()}
  if(act==='flag'){s.flag[s.cur]=!s.flag[s.cur];persist();return renderExam()}
  if(act==='endsec')return endSection(false);
  if(act==='fs'){const i=Number(d.i),a=Array.isArray(s.ans[i])?s.ans[i].slice():[null,null];a[Number(d.k)]=Number(d.j);s.ans[i]=a;persist();return renderExam()}
  if(act==='me'){s.ans[Number(d.i)]=Number(d.v);persist();return renderExam()}
  if(act==='ls'){s.ans[Number(d.i)]=Number(d.v);persist();return renderExam()}
  if(act==='lsc'){s.scratch=s.scratch||{};const m=s.scratch[s.cur]=s.scratch[s.cur]||{};const c=Number(d.c),cur=m[c];if(cur==null)m[c]=0;else if(cur>=4)delete m[c];else m[c]=cur+1;return renderExam()}
});
document.addEventListener('change',e=>{const t=e.target;if(t.dataset.act!=='ga'||!S)return;const s=S.sections[S.secIdx];s.ans[Number(t.dataset.i)]=Number(t.dataset.v);persist();
  const pal=document.querySelectorAll('.pal button')[s.cur];if(pal){const base=s.qmap.findIndex(m=>m[0]===s.cur);const all=s.items[s.cur].qs.every((_,j)=>answered(s,base+j));pal.classList.toggle('a',all)}
  const ac=$('#acount');if(ac)ac.textContent=s.qmap.filter((_,i)=>answered(s,i)).length});
document.addEventListener('keydown',e=>{if(e.target.matches('input,select,textarea')||$('#modal').innerHTML)return;
  if(VIEW==='exam'&&S&&S.phase==='sec'){const s=S.sections[S.secIdx];const pages=s.key==='GA'?s.items.length:nQ(s);
    if(e.key==='ArrowRight'&&s.cur<pages-1){s.cur++;persist();renderExam()}
    else if(e.key==='ArrowLeft'&&s.cur>0){s.cur--;persist();renderExam()}
    else if(s.key==='LS'){const v='abcde'.indexOf(e.key.toLowerCase());if(v>=0){s.ans[s.cur]=v;persist();renderExam()}}}
  else if(VIEW==='trainer'&&TR.ans==null){const v='abcde'.indexOf(e.key.toLowerCase());if(v>=0)document.querySelector(`[data-act=trans][data-v="${v}"]`)?.click()}
  else if(VIEW==='trainer'&&e.key==='Enter')trNew()});
{const h=location.hash.slice(1);go(ROUTES.includes(h)?h:'home')}
