// ===== MATHEMATICAL EQUATIONS (letters = whole numbers 1–20) =====
const ME_TPL=[
  {n:1,f:(x,k)=>x+k,show:(X,k,m)=>`${X} + ${k} = ${m}`,k:[1,15]},
  {n:1,f:(x,k)=>k+x,show:(X,k,m)=>`${k} + ${X} = ${m}`,k:[2,15]},
  {n:1,f:(x,k)=>x-k,show:(X,k,m)=>`${X} − ${k} = ${m}`,k:[1,10],ok:m=>m>0},
  {n:1,f:(x,k)=>k-x,show:(X,k,m)=>`${k} − ${X} = ${m}`,k:[21,30],ok:m=>m>0},
  {n:1,f:(x,k)=>k*x,show:(X,k,m)=>`${k} × ${X} = ${m}`,k:[2,6]},
  {n:1,f:(x,k)=>k*x-1,show:(X,k,m)=>`${k} × ${X} − 1 = ${m}`,k:[2,5]},
  {n:2,f:(x,y)=>x+y,show:(X,Y,m)=>`${X} + ${Y} = ${m}`},
  {n:2,f:(x,y)=>x-y,show:(X,Y,m)=>`${X} − ${Y} = ${m}`,ok:m=>m>0},
  {n:2,f:(x,y)=>x*y,show:(X,Y,m)=>`${X} × ${Y} = ${m}`,ok:m=>m<=120},
  {n:2,rel:true,f:(x,y,k)=>k*x===y,show:(X,Y,k)=>`${k} × ${X} = ${Y}`,k:[2,5]},
  {n:2,rel:true,f:(x,y,k)=>x-k===y,show:(X,Y,k)=>`${X} − ${k} = ${Y}`,k:[1,9]},
  {n:2,rel:true,f:(x,y,k)=>k-x===y,show:(X,Y,k)=>`${k} − ${X} = ${Y}`,k:[10,25]},
  {n:2,rel:true,f:(x,y,k)=>x+k===y,show:(X,Y,k)=>`${X} + ${k} = ${Y}`,k:[1,9]},
  {n:3,f:(x,y,z)=>x+y-z,show:(X,Y,Z,m)=>`${X} + ${Y} − ${Z} = ${m}`,ok:m=>m>0},
  {n:3,f:(x,y,z)=>x+y+z,show:(X,Y,Z,m)=>`${X} + ${Y} + ${Z} = ${m}`},
  {n:3,f:(x,y,z)=>x*y-z,show:(X,Y,Z,m)=>`${X} × ${Y} − ${Z} = ${m}`,ok:m=>m>0&&m<=150},
];
function meMakeEq(r,vals,letters,tplIdxs){
  const t=ME_TPL[pick(r,tplIdxs)];
  const vs=shuffle(r,letters).slice(0,t.n);if(vs.length<t.n)return null;
  const x=vs.map(l=>vals[l]);
  if(t.rel){const k=ri(r,t.k[0],t.k[1]);if(!t.f(x[0],x[1],k))return null;
    return {vars:vs,check:a=>t.f(a[vs[0]],a[vs[1]],k),text:t.show(vs[0],vs[1],k)}}
  if(t.n===1){const k=ri(r,t.k[0],t.k[1]);const m=t.f(x[0],k);if(t.ok&&!t.ok(m))return null;
    return {vars:vs,check:a=>t.f(a[vs[0]],k)===m,text:t.show(vs[0],k,m)}}
  const m=t.f(...x);if(t.ok&&!t.ok(m))return null;
  return {vars:vs,check:a=>t.f(...vs.map(l=>a[l]))===m,text:t.show(...vs,m)}}
function meSolutions(eqs,letters,limit){
  const sols=[],a={};
  (function rec(i){if(sols.length>limit)return;
    if(i===letters.length){if(eqs.every(e=>e.check(a)))sols.push({...a});return}
    for(let v=1;v<=20;v++){a[letters[i]]=v;
      // prune: equations fully assigned
      let bad=false;for(const e of eqs){if(e.vars.every(l=>letters.indexOf(l)<=i)&&!e.check(a)){bad=true;break}}
      if(!bad)rec(i+1)}
    delete a[letters[i]]})(0);
  return sols}
function genEquation(r,level){
  const nL={easy:2,medium:3,hard:4}[level]||3;
  for(let tries=0;tries<400;tries++){
    const letters=['A','B','C','D'].slice(0,nL);const vals={};letters.forEach(l=>vals[l]=ri(r,1,20));
    const single=[0,1,2,3,4,5],multi=[6,7,8,9,10,11,12].concat(nL>=3?[13,14,15]:[]);
    const eqs=[];let ok=true;
    const nE=nL;
    for(let e=0;e<nE;e++){let eq=null;
      for(let t=0;t<30&&!eq;t++){
        const pool=(level==='easy'&&e===0)?single:(level==='hard'?multi:(e===0?single:multi.concat(single.slice(0,2))));
        eq=meMakeEq(r,vals,letters,pool);if(eq&&eqs.some(q=>q.text===eq.text))eq=null}
      if(!eq){ok=false;break}eqs.push(eq)}
    if(!ok)continue;
    if(!letters.every(l=>eqs.some(e=>e.vars.includes(l))))continue;
    const sols=meSolutions(eqs,letters,2);if(sols.length!==1)continue;
    // target: for hard prefer a letter not found by a single-unknown equation
    const target=pick(r,letters);
    return {type:'ME',level,eqs:shuffle(r,eqs).map(e=>e.text),target,answer:vals[target],vals,expl:meExplain(eqs,letters,vals)}}
  return null}
function meExplain(eqs,letters,vals){
  const known={},lines=[];let guard=0;
  while(Object.keys(known).length<letters.length&&guard++<10){
    let prog=false;
    for(const e of eqs){const un=e.vars.filter(l=>!(l in known));
      if(un.length===1){const l=un[0];known[l]=vals[l];lines.push(`From <b>${e.text}</b> → ${l} = ${vals[l]}`);prog=true}}
    if(!prog){const unk=e=>e.vars.filter(l=>!(l in known));let done=false;
      for(let i=0;i<eqs.length&&!done;i++)for(let j=i+1;j<eqs.length&&!done;j++){
        const u=[...new Set([...unk(eqs[i]),...unk(eqs[j])])];
        if(u.length===2&&unk(eqs[i]).length&&unk(eqs[j]).length){
          lines.push(`No single-unknown equation left. Take <b>${eqs[i].text}</b> and <b>${eqs[j].text}</b> together (substitute one into the other, or add/subtract them) → ${u.map(l=>l+' = '+vals[l]).join(', ')}`);
          u.forEach(l=>known[l]=vals[l]);done=true}}
      if(!done){const rest=letters.filter(l=>!(l in known));
        lines.push(`Combine the remaining equations (${eqs.filter(e=>unk(e).length).map(e=>'<b>'+e.text+'</b>').join(', ')}): substitute step by step → ${rest.map(l=>l+' = '+vals[l]).join(', ')}`);
        rest.forEach(l=>known[l]=vals[l])}}}
  lines.push(`Check: every equation holds with ${letters.map(l=>l+' = '+vals[l]).join(', ')}.`);
  return lines}

