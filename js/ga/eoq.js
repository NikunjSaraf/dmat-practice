// Optimal order quantity (EOQ) — Business administration
registerGA({id:'eoq',area:'Business administration',build(r){
  let D,S,H,Q,n;for(;;){Q=pick(r,[100,150,200,250,300,400]);H=pick(r,[2,4,5,8,10]);n=pick(r,[4,5,8,10,12,20]);D=n*Q;S=Q*H/(2*n);if(Number.isInteger(S)&&S>=5)break}
  const L=pick(r,[1,2,3]),pr=pick(r,[5,8,12,20]),wk=D/50,TC=2*n*S;
  const html=`<p>A laboratory distributor decides how many units to purchase in each order. Annual demand D is known, constant and spread evenly over 50 working weeks. Each delivery arrives at once when stock reaches zero, so inventory falls linearly from Q to zero and averages Q/2. There are no shortages, discounts or storage limits.</p><p>Every order incurs a fixed cost S, independent of its size. The annual holding cost H applies to each unit of average inventory. The unit purchase price does not depend on order size.</p><p>Annual ordering cost = (D/Q) × S. Annual holding cost = (Q/2) × H. Total relevant cost C(Q) = DS/Q + HQ/2. The optimal order quantity is Q* = √(2DS/H). At Q*, annual ordering and holding costs are equal. Orders must be placed a lead time L before stock runs out.</p>`+tbl([['Annual demand D',`${N(D)} units/year`],['Fixed ordering cost S',`${S} € per order`],['Holding cost H',`${H} € per unit per year`],['Unit purchase price',`${pr} €`],['Lead time L',`${L} week${L>1?'s':''}`]],['Input','Value'])+`<p>Each question uses the base data unless it describes a change.</p>`;
  const {pool,add}=poolOf(r);
  add('What is the optimal order quantity Q*?',`${Q} units`,[`${Q*2} units`,`${Q/2} units`,`${Math.round(Math.sqrt(D*S/H))} units`],`Q* = √(2·${D}·${S}/${H}) = ${Q}.`);
  add('How many orders per year are placed at Q*?',`${n}`,[`${n*2}`,`${n/2}`,`${n+2}`],`D/Q* = ${D}/${Q}.`);
  add('What is the annual ordering cost at Q*?',`${n*S} €`,[`${n*S*2} €`,`${S} €`,`${Q*H} €`],`(D/Q*)·S = ${n}·${S}.`);
  add('What is the annual holding cost at Q*?',`${Q*H/2} €`,[`${Q*H} €`,`${Q*H/4} €`,`${n*S*2} €`],`(Q*/2)·H = ${Q/2}·${H}.`);
  add('What is the total relevant annual cost at Q*?',`${TC} €`,[`${TC/2} €`,`${TC+D*pr} €`,`${TC*2} €`],'Ordering + holding, which are equal at Q*.');
  add('What is the average inventory when ordering Q* each time?',`${Q/2} units`,[`${Q} units`,`${Q*2} units`,`${Q/4} units`],'Inventory falls linearly from Q* to 0.');
  add('What is the maximum inventory level?',`${Q} units`,[`${Q/2} units`,`${Q*2} units`,`${N(wk)} units`],'Stock peaks just after a delivery of Q* units.');
  add('Annual demand becomes nine times the base demand. What happens to Q*?','It triples',['It becomes nine times larger','It becomes one third','It stays the same'],'Q* ∝ √D; √9 = 3.');
  add('Annual demand becomes four times the base demand. What happens to Q*?','It doubles',['It quadruples','It halves','It stays the same'],'√4 = 2.');
  add('H becomes four times its base value. What happens to Q*?','It halves',['It quadruples','It doubles','It falls to one quarter'],'Q* ∝ 1/√H.');
  add('S becomes four times its base value. What happens to Q*?','It doubles',['It quadruples','It halves','It stays the same'],'Q* ∝ √S.');
  add('Both D and S double. What happens to Q*?','It doubles',['It quadruples','It stays the same','It increases by √2'],'√(2·2) = 2.');
  add('Both D and H double. What happens to Q*?','It stays the same',['It doubles','It halves','It quadruples'],'The factors cancel inside the root.');
  add('Annual demand quadruples. What happens to the number of orders per year?','It doubles',['It quadruples','It stays the same','It halves'],'Orders = 4D/(2Q*) = 2 × base.');
  add('At Q*, how do annual ordering and holding costs compare?','They are equal',['Ordering is twice holding','Holding is twice ordering','It depends on the price'],'Stated in the text.');
  add('Why is the unit purchase cost excluded from C(Q)?','With constant demand and price it does not depend on Q',['It is included in H','It is always zero','Customers pay it'],'Annual purchase cost = D × price whatever Q is.');
  add('What is the annual purchase cost of the goods?',`${N(D*pr)} €`,[`${N(Q*pr)} €`,`${N(n*pr)} €`,`${N(TC)} €`],`D × price = ${D}·${pr}.`);
  add('If the unit purchase price rises, what happens to Q*?','It stays the same',['It rises','It falls','It doubles'],'Price does not appear in the Q* formula.');
  add('How many weeks pass between two orders?',`${N(50/n)} weeks`,[`${n} weeks`,`${N(50/n/2)} weeks`,`${N(Q/wk/2)} weeks`],`50 weeks / ${n} orders.`);
  add('What is the weekly demand?',`${N(wk)} units`,[`${N(D/52)} units`,`${N(wk*2)} units`,`${N(Q/50)} units`],`${D}/50.`);
  add('At what stock level should a new order be placed (reorder point)?',`${N(wk*L)} units`,[`${N(wk)} units`,`${Q} units`,`${N(wk*(L+1))} units`],`Demand during the lead time: ${N(wk)} × ${L}.`);
  add('If the firm orders 2Q* each time, what is the annual ordering cost?',`${n*S/2} €`,[`${n*S*2} €`,`${n*S} €`,`${Q*H} €`],'Half as many orders.');
  add('If the firm orders 2Q* each time, what is the annual holding cost?',`${Q*H} €`,[`${Q*H/2} €`,`${Q*H*2} €`,`${n*S/2} €`],'Average inventory doubles.');
  add('If the firm orders 2Q* each time, what is the total relevant cost?',`${N(2.5*n*S)} €`,[`${TC} €`,`${TC*2} €`,`${N(1.5*n*S)} €`],`${n*S/2} + ${Q*H} €.`);
  add('Ordering 2Q* and ordering Q*/2: how do their total relevant costs compare?','They are equal',['2Q* is cheaper','Q*/2 is cheaper','It depends on the price'],'Both cost 2.5 × the ordering cost at Q*: the cost curve is symmetric in this sense.');
  add('Which expression gives the total relevant cost at Q*?','√(2DSH)',['√(2DS/H)','2DS/H','DS/H'],'C(Q*) = Q*·H = √(2DSH).');
  add('If the firm placed one order every week, how large would each order be?',`${N(wk)} units`,[`${Q} units`,`${N(wk*2)} units`,`${N(D/12)} units`],'50 orders a year.');
  add('Which is an assumption of the base model?','Deliveries arrive at once when stock reaches zero',['Demand varies by season','Large orders get discounts','Shortages are allowed'],'Stated in the text.');
  add('How does inventory change between deliveries?','It falls linearly from Q* to zero',['It stays constant','It falls in steps each month','It rises steadily'],'Constant demand empties stock at an even rate.');
  add('If the fixed ordering cost S fell almost to zero, what would the optimal policy become?','Order very small quantities very often',['Order once a year','Hold maximum stock','Stop ordering'],'Q* → 0 as S → 0.');
  return {title:'Optimal order quantity',html,pool}}});
