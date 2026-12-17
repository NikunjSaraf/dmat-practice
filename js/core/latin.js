// ===== LATIN SQUARES (5x5, A–E) =====
function randomLatin(r){
  const g=new Array(25).fill(-1);
  function fill(i){if(i===25)return true;const row=(i/5)|0,col=i%5;
    for(const v of shuffle(r,[0,1,2,3,4])){let ok=true;
      for(let k=0;k<5;k++){if(g[row*5+k]===v||g[k*5+col]===v){ok=false;break}}
      if(ok){g[i]=v;if(fill(i+1))return true;g[i]=-1}}
    return false}
  fill(0);return g}
const cellName=i=>`row ${((i/5)|0)+1}, col ${i%5+1}`;
// singles solver that records steps + dependencies; returns needed steps to reach target or null
function lsSolve(givens,target){
  const g=givens.slice(),step=new Array(25).fill(null),steps=[];
  const rowOf=i=>(i/5)|0,colOf=i=>i%5;
  const findIn=(cells,v)=>cells.find(c=>g[c]===v);
  const rowCells=r=>[0,1,2,3,4].map(k=>r*5+k),colCells=c=>[0,1,2,3,4].map(k=>k*5+c);
  function cand(i){const s=[];for(let v=0;v<5;v++){if(rowCells(rowOf(i)).some(c=>g[c]===v))continue;if(colCells(colOf(i)).some(c=>g[c]===v))continue;s.push(v)}return s}
  let guard=0;
  while(g[target]<0&&guard++<30){
    let found=null;
    // naked singles
    for(let i=0;i<25&&!found;i++){if(g[i]>=0)continue;const cs=cand(i);if(cs.length===1){
      const v=cs[0],deps=[];for(let o=0;o<5;o++){if(o===v)continue;deps.push(findIn(rowCells(rowOf(i)),o)??findIn(colCells(colOf(i)),o))}
      found={cell:i,val:v,type:'naked',deps}}}
    // hidden singles
    if(!found){for(let u=0;u<10&&!found;u++){const cells=u<5?rowCells(u):colCells(u-5);
      for(let v=0;v<5&&!found;v++){if(cells.some(c=>g[c]===v))continue;const spots=cells.filter(c=>g[c]<0&&cand(c).includes(v));
        if(spots.length===1){const i=spots[0],deps=[];
          for(const c of cells){if(c===i||g[c]>=0)continue;deps.push(u<5?findIn(colCells(colOf(c)),v):findIn(rowCells(rowOf(c)),v))}
          for(const c of cells){if(c!==i&&g[c]>=0)deps.push(c)}
          found={cell:i,val:v,type:'hidden',unit:u<5?'row '+(u+1):'column '+(u-4),deps}}}}}
    if(!found)return null;
    g[found.cell]=found.val;step[found.cell]=found;steps.push(found)}
  if(g[target]<0)return null;
  const need=new Set(),st=[target];
  while(st.length){const c=st.pop();if(step[c]&&!need.has(c)){need.add(c);for(const d of step[c].deps)if(d!=null)st.push(d)}}
  return steps.filter(s=>need.has(s.cell))}
function lsExplain(s,g0){
  const L=v=>LET[v];
  if(s.type==='naked'){
    const rowL=[],colL=[];const r=(s.cell/5)|0,c=s.cell%5;
    for(const d of s.deps){if(((d/5)|0)===r)rowL.push(d);else colL.push(d)}
    return `${cellName(s.cell)} = <b>${L(s.val)}</b>: the only letter not already in row ${r+1} or column ${c+1}.`}
  return `${cellName(s.cell)} = <b>${L(s.val)}</b>: in ${s.unit}, ${L(s.val)} cannot go anywhere else (each other empty cell already sees a ${L(s.val)} in its ${s.unit.startsWith('row')?'column':'row'}).`}
const LS_BANDS={easy:[1,1],medium:[2,3],hard:[4,9]};
function genLatin(r,level){
  const band=LS_BANDS[level]||LS_BANDS.medium;
  for(let tries=0;tries<80;tries++){
    const sol=randomLatin(r),target=ri(r,0,24);
    const g=sol.slice();g[target]=-1;
    const order=shuffle(r,[...Array(25).keys()].filter(i=>i!==target));
    const snaps=[];
    for(const i of order){const keep=g[i];g[i]=-1;const st=lsSolve(g,target);
      if(!st){g[i]=keep;continue}
      const giv=g.filter(x=>x>=0).length;
      if(st.length>=band[0]&&st.length<=band[1]&&giv>=8&&giv<=15)snaps.push({g:g.slice(),steps:st})}
    if(snaps.length){const s=snaps[Math.floor(r()*snaps.length)];
      return {type:'LS',level,grid:s.g,target,answer:sol[target],sol,steps:s.steps}}}
  return null}

