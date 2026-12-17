// ===== FIGURE SEQUENCES (4×4 matrices, choose matrix 5 and 6) =====
const FS_N=4,COLORS=['#ffffff','#9aa0a8','#1d2024'],CNAMES=['white','grey','black'];
const RING=(()=>{const p=[];for(let c=0;c<4;c++)p.push([0,c]);for(let rr=1;rr<4;rr++)p.push([rr,3]);for(let c=2;c>=0;c--)p.push([3,c]);for(let rr=2;rr>=1;rr--)p.push([rr,0]);return p})();
function fsPos(o,t){
  if(o.move==='static')return o.start;
  if(o.move==='ring'){const i=((o.ringStart+o.dir*o.step*t)%12+12)%12;return RING[i]}
  // line with bounce
  let [rr,cc]=o.start,[dr,dc]=o.d;
  for(let s=0;s<t*o.step;s++){let nr=rr+dr,nc=cc+dc;
    if(nr<0||nr>3){dr=-dr;nr=rr+dr}if(nc<0||nc>3){dc=-dc;nc=cc+dc}rr=nr;cc=nc}
  return [rr,cc]}
function fsState(o,t){return {shape:o.shape,pos:fsPos(o,t),col:((o.col0+o.dcol*t)%3+3)%3,rot:((o.rot0+o.drot*t)%4+4)%4}}
function fsFrame(objs,t){return objs.map(o=>fsState(o,t))}
const fsKey=f=>f.map(s=>`${s.shape}${s.pos}${s.col}${s.rot}`).sort().join('|');
function fsCollides(f){const k=f.map(s=>s.pos.join());return new Set(k).size!==k.length}
function fsRuleText(o){
  const nm=`${o.shape==='tri'?'Triangle':o.shape==='circle'?'Circle':'Square'}`;
  const parts=[];
  if(o.move==='static')parts.push('stays in place');
  else if(o.move==='ring')parts.push(`moves ${o.step} cell${o.step>1?'s':''} ${o.dir>0?'clockwise':'counter-clockwise'} around the outer ring`);
  else{const dn={'-1,0':'up','1,0':'down','0,-1':'left','0,1':'right','-1,-1':'up-left','-1,1':'up-right','1,-1':'down-left','1,1':'down-right'}[o.d.join()];
    parts.push(`moves ${o.step} cell${o.step>1?'s':''} ${dn} per step and bounces back at the edge`)}
  if(o.dcol)parts.push(`colour steps ${o.dcol>0?'white→grey→black→white':'black→grey→white→black'}`);
  else parts.push(`colour stays ${CNAMES[o.col0]}`);
  if(o.shape==='tri')parts.push(o.drot?`turns a quarter ${o.drot>0?'clockwise':'counter-clockwise'} each step`:'keeps its direction');
  return `${nm}: ${parts.join('; ')}.`}
function genFigure(r,level){
  const nObj={easy:1,medium:2,hard:3}[level]||2;
  for(let tries=0;tries<300;tries++){
    const shapes=shuffle(r,['circle','square','tri']).slice(0,nObj);
    const objs=shapes.map(shape=>{
      const mv=level==='easy'?pick(r,['line','ring']):pick(r,['line','ring','line','static']);
      const o={shape,move:mv,step:1,col0:ri(r,0,2),dcol:0,rot0:ri(r,0,3),drot:0};
      if(mv==='ring'){o.ringStart=ri(r,0,11);o.dir=pick(r,[1,-1]);o.start=RING[o.ringStart];if(level==='hard'&&r()<.4)o.step=2}
      else{o.start=[ri(r,0,3),ri(r,0,3)];o.d=level==='easy'?pick(r,[[0,1],[0,-1],[1,0],[-1,0]]):pick(r,[[0,1],[0,-1],[1,0],[-1,0],[1,1],[-1,1],[1,-1],[-1,-1]])}
      const extra=level==='easy'?r()<.5:r()<.8;
      if(extra){if(shape==='tri'&&r()<.6)o.drot=pick(r,[1,-1]);else o.dcol=pick(r,[1,-1])}
      if(level==='hard'&&r()<.5){o.dcol=o.dcol||pick(r,[1,-1]);if(shape==='tri')o.drot=o.drot||pick(r,[1,-1])}
      return o});
    if(objs.every(o=>o.move==='static'&&!o.dcol&&!o.drot))continue;
    const frames=[0,1,2,3,4,5].map(t=>fsFrame(objs,t));
    if(frames.some(fsCollides))continue;
    if(new Set(frames.slice(0,4).map(fsKey)).size<3)continue;
    const opt5=fsDistract(r,objs,4,frames[4]),opt6=fsDistract(r,objs,5,frames[5]);
    if(!opt5||!opt6)continue;
    return {type:'FS',level,frames:frames.slice(0,4),opts:[opt5.opts,opt6.opts],answer:[opt5.ans,opt6.ans],rules:objs.map(fsRuleText)}}
  return null}
function fsDistract(r,objs,t,correct){
  const seen=new Set([fsKey(correct)]),out=[];
  for(let k=0;k<60&&out.length<2;k++){
    const f=correct.map(s=>({...s,pos:s.pos.slice()}));const i=ri(r,0,f.length-1),s=f[i],o=objs[i];
    const mode=pick(r,['pos','pos','col','rot','prev']);
    if(mode==='prev'){const p=fsState(o,t-1);s.pos=p.pos}
    else if(mode==='pos'){const alt=o.move==='ring'?RING[((RING.findIndex(p=>p.join()===s.pos.join())-o.dir)%12+12)%12+0]:[s.pos[0]+pick(r,[-1,0,1]),s.pos[1]+pick(r,[-1,0,1])];
      if(o.move==='line'&&r()<.5){const p=fsPos(o,t-1);s.pos=[p[0]+o.d[0]*o.step,p[1]+o.d[1]*o.step];if(s.pos[0]<0||s.pos[0]>3||s.pos[1]<0||s.pos[1]>3)s.pos=[p[0]-o.d[0],p[1]-o.d[1]]}else s.pos=alt}
    else if(mode==='col')s.col=(s.col+pick(r,[1,2]))%3;
    else{if(s.shape!=='tri')continue;s.rot=(s.rot+pick(r,[1,2,3]))%4}
    if(s.pos[0]<0||s.pos[0]>3||s.pos[1]<0||s.pos[1]>3)continue;
    if(fsCollides(f))continue;const key=fsKey(f);if(seen.has(key))continue;seen.add(key);out.push(f)}
  if(out.length<2)return null;
  const opts=shuffle(r,[correct,...out]);return {opts,ans:opts.indexOf(correct)}}
function fsSvg(frame,size){
  const s=size||132,c=s/4;let h=`<svg viewBox="0 0 ${s} ${s}" width="${s}" height="${s}" class="mx" role="img" aria-label="matrix">`;
  h+=`<rect x="0.5" y="0.5" width="${s-1}" height="${s-1}" class="mxbg"/>`;
  for(let i=1;i<4;i++)h+=`<line x1="${i*c}" y1="0" x2="${i*c}" y2="${s}" class="mxl"/><line x1="0" y1="${i*c}" x2="${s}" y2="${i*c}" class="mxl"/>`;
  for(const st of frame){const cx=st.pos[1]*c+c/2,cy=st.pos[0]*c+c/2,R=c*.32,fill=COLORS[st.col];
    const a=`fill="${fill}" stroke="#1d2024" stroke-width="1.6"`;
    if(st.shape==='circle')h+=`<circle cx="${cx}" cy="${cy}" r="${R}" ${a}/>`;
    else if(st.shape==='square')h+=`<rect x="${cx-R*.9}" y="${cy-R*.9}" width="${R*1.8}" height="${R*1.8}" ${a}/>`;
    else h+=`<polygon points="${cx},${cy-R*1.05} ${cx+R},${cy+R*.8} ${cx-R},${cy+R*.8}" transform="rotate(${st.rot*90} ${cx} ${cy})" ${a}/>`}
  return h+'</svg>'}
