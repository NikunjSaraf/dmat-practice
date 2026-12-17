// ===== General Academic: shared helpers and the passage registry =====
const fmt=n=>{if(typeof n!=='number')return String(n);const v=Math.round(n*1000)/1000;return v.toLocaleString('en-US',{maximumFractionDigits:3})};
function mcq(r,q,correct,distr,exp){
  const c=String(correct),seen=new Set([c]),opts=[c];
  for(const d of distr){const s=String(d);if(!seen.has(s)&&opts.length<4){seen.add(s);opts.push(s)}}
  const m=c.match(/\d[\d,]*(\.\d+)?/);
  if(m){const v=parseFloat(m[0].replace(/,/g,''));
    for(const x of [v*2,v/2,v+1,v-1,v*1.5,v+2,v*3,v+10,v-2,v*4]){if(opts.length>=4)break;if(x<=0&&v>0)continue;
      const s=c.slice(0,m.index)+fmt(x)+c.slice(m.index+m[0].length);if(!seen.has(s)){seen.add(s);opts.push(s)}}}
  let k=2;while(opts.length<4){const s=c+' ('+k+')';if(!seen.has(s)){seen.add(s);opts.push(s)}k++}
  const sh=shuffle(r,opts);return {q,opts:sh,ans:sh.indexOf(c),exp}}
const N=fmt;
const tbl=(rows,head)=>`<table class="dt"><thead><tr><th>${head[0]}</th><th>${head[1]}</th></tr></thead><tbody>${rows.map(([a,b])=>`<tr><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>`;
const frac=(a,b)=>{const g=(x,y)=>y?g(y,x%y):x;const d=g(a,b);return b/d===1?`${a/d}`:`${a/d}/${b/d}`};
// Each passage type registers {id, area, build(r)} where build returns {title, html, pool:[mcq,...]}
const GA_TPL=[];
function registerGA(t){GA_TPL.push(t)}
// helper used inside build(): collects questions into a pool
// mcq3: like mcq, but pads fraction answers with distinct, simplified fractions between 0 and 1
function mcq3(r,q,correct,distr,exp){
  const c=String(correct);
  if(!/^\d+\/\d+$/.test(c))return mcq(r,q,correct,distr,exp);
  const val=s=>{const m=String(s).match(/^(\d+)\/(\d+)$/);return m?m[1]/m[2]:Number(s)};
  const opts=[c],vals=[val(c)];
  const push=s=>{const v=val(s);if(opts.length<4&&!opts.includes(String(s))&&!vals.some(x=>Math.abs(x-v)<1e-9)&&!(v>1)){opts.push(String(s));vals.push(v)}};
  distr.forEach(push);
  const [a,b]=c.split('/').map(Number);
  for(const [x,y] of [[a+1,b],[a,b+1],[a,2*b],[Math.max(1,a-1),b],[2*a,b],[a+2,b+1],[a,b+2],[1,b],[b-a,b]]){if(opts.length>=4)break;if(x>0&&y>0&&x<=y)push(frac(x,y))}
  let k=3;while(opts.length<4){push(frac(1,k));k++}
  const sh=shuffle(r,opts);return {q,opts:sh,ans:sh.indexOf(c),exp}}
function poolOf(r){const pool=[];const add=(q,c,d,e)=>pool.push(mcq3(r,q,c,d,e));return {pool,add}}
function genPassage(r,tplId){
  const t=GA_TPL.find(x=>x.id===tplId);const p=t.build(r);
  const k=r()<0.5?6:7;const qs=shuffle(r,p.pool).slice(0,k);
  return {type:'GA',tpl:t.id,area:t.area,title:p.title,html:p.html,qs}}
