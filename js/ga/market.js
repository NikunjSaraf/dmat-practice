// Market equilibrium — Economics
registerGA({id:'mkt',area:'Economics',build(r){
  let a,b,c,d,P,Q;for(;;){b=pick(r,[2,3,4,5]);d=pick(r,[1,2,3]);P=ri(r,6,20);c=pick(r,[0,10,20]);Q=c+d*P;a=Q+b*P;if(a<=200)break}
  const Pc=P-pick(r,[2,3,4]),Ph=P+pick(r,[2,3]),m=pick(r,[1,2]),k=(b+d)*m,P2=P+m,Q2=c+d*P2;
  const Qd=x=>a-b*x,Qs=x=>c+d*x;
  const html=`<p>In a competitive market for a regional product, the quantity demanded and the quantity supplied (in thousand units per month) depend on the price P (€):</p><p>Demand: Q<sub>d</sub> = ${a} − ${b}P &nbsp;&nbsp; Supply: Q<sub>s</sub> = ${c?c+' + ':''}${d}P</p><p>The market is in equilibrium (it "clears") when Q<sub>d</sub> = Q<sub>s</sub>. If the price is held below equilibrium (a binding price ceiling), the gap between demand and supply is a shortage and only the quantity supplied is traded; if it is held above (a binding price floor), the gap is a surplus. A change in the product's own price moves along the curves; other changes shift them. A rise in consumer income shifts demand for a normal good to the right; cheaper inputs shift supply to the right. Consumer surplus is the area between the demand curve and the price, up to the quantity traded.</p>`;
  const {pool,add}=poolOf(r);
  add('What is the equilibrium price?',`${P} €`,[`${P+2} €`,`${P-1} €`,`${N(a/b)} €`],`${a} − ${b}P = ${c} + ${d}P → P = ${a-c}/${b+d}.`);
  add('What is the equilibrium quantity?',`${Q} thousand units`,[`${a} thousand units`,`${Q+b} thousand units`,`${N(Q/2)} thousand units`],`${c} + ${d}·${P}.`);
  add('What is total revenue at equilibrium?',`${N(P*Q)} thousand €`,[`${N(P+Q)} thousand €`,`${N(a*P)} thousand €`,`${N(P*Q/2)} thousand €`],'Price × quantity.');
  add(`A price ceiling of ${Pc} € is imposed. How large is the shortage?`,`${Qd(Pc)-Qs(Pc)} thousand units`,[`${Qd(Pc)} thousand units`,`${Qs(Pc)} thousand units`,`${P-Pc} thousand units`],`Q_d = ${Qd(Pc)}, Q_s = ${Qs(Pc)}.`);
  add(`Under the ${Pc} € price ceiling, how much is actually bought and sold?`,`${Qs(Pc)} thousand units`,[`${Qd(Pc)} thousand units`,`${Q} thousand units`,`${Qd(Pc)-Qs(Pc)} thousand units`],'Only what suppliers offer is traded.');
  add(`What quantity is supplied at ${Pc} €?`,`${Qs(Pc)} thousand units`,[`${Qd(Pc)} thousand units`,`${Q} thousand units`,`${Qs(Pc)+d} thousand units`],`${c} + ${d}·${Pc}.`);
  add(`What quantity is demanded at ${Ph} €?`,`${Qd(Ph)} thousand units`,[`${Qs(Ph)} thousand units`,`${Q} thousand units`,`${Qd(Ph)+b} thousand units`],`${a} − ${b}·${Ph}.`);
  add(`At a price of ${Ph} €, what is the situation?`,`A surplus of ${Qs(Ph)-Qd(Ph)} thousand units`,[`A shortage of ${Qs(Ph)-Qd(Ph)} thousand units`,'Equilibrium',`A surplus of ${Qs(Ph)} thousand units`],`Q_s = ${Qs(Ph)} > Q_d = ${Qd(Ph)}.`);
  add('A price ceiling is set above the equilibrium price. What is its effect?','None: the market stays at equilibrium',['A shortage','A surplus','The price rises to the ceiling'],'It does not bind.');
  add('A price floor is set above the equilibrium price. What results?','A surplus',['A shortage','No effect','Equilibrium at a lower price'],'Supply exceeds demand.');
  add('At the equilibrium price, how large is the shortage?','Zero',[`${Q} thousand units`,`${b} thousand units`,'It cannot be determined'],'The market clears.');
  add('Excess supply in a free market tends to make the price…','Fall',['Rise','Stay fixed','Double'],'Sellers cut prices to sell surplus stock.');
  add('By how much does quantity demanded change when the price rises by 1 €?',`It falls by ${b} thousand units`,[`It rises by ${d} thousand units`,`It falls by ${d} thousand units`,`It falls by ${b+d} thousand units`],`Slope of demand: −${b}.`);
  add('By how much does quantity supplied change when the price rises by 1 €?',`It rises by ${d} thousand units`,[`It falls by ${b} thousand units`,`It rises by ${b} thousand units`,'It does not change'],`Slope of supply: +${d}.`);
  add('What quantity would be demanded if the product were free?',`${a} thousand units`,[`${c} thousand units`,'0 thousand units',`${Q} thousand units`],'Set P = 0 in demand.');
  add('Above which price would nobody buy the product?',`${N(a/b)} €`,[`${N(a/d)} €`,`${P} €`,`${N(2*P)} €`],'Q_d = 0 when P = a/b.');
  add(`Demand rises by ${k} thousand units at every price. What is the new equilibrium price?`,`${P2} €`,[`${P} €`,`${P+k} €`,`${P-m} €`],`(${a+k} − ${c})/${b+d}.`);
  add(`Demand rises by ${k} thousand units at every price. What is the new equilibrium quantity?`,`${Q2} thousand units`,[`${Q} thousand units`,`${Q+k} thousand units`,`${Q2+d} thousand units`],`${c} + ${d}·${P2}.`);
  add('What is the consumer surplus at equilibrium?',`${N(Q*(a/b-P)/2)} thousand €`,[`${N(Q*(a/b-P))} thousand €`,`${N(P*Q)} thousand €`,`${N(Q*P/2)} thousand €`],`½ · ${Q} · (${N(a/b)} − ${P}).`);
  add('Consumer incomes rise and the product is a normal good. What happens to equilibrium price and quantity?','Both rise',['Price rises, quantity falls','Both fall','Price falls, quantity rises'],'Demand shifts right.');
  add('Consumer incomes rise and the product is an inferior good. What happens to demand?','It falls (shifts left)',['It rises','It does not change','Supply rises'],'Inferior goods are bought less as income grows.');
  add('Input costs fall. What happens to equilibrium price and quantity?','Price falls, quantity rises',['Both rise','Both fall','Price rises, quantity falls'],'Supply shifts right.');
  add('A cheaper substitute product appears. What happens to equilibrium price and quantity?','Both fall',['Both rise','Price rises, quantity falls','No change'],'Demand shifts left.');
  add('The price of a complementary good rises. What happens to demand for this product?','It falls',['It rises','It does not change','Supply falls'],'Complements are used together.');
  add('A tax on producers raises their cost per unit. What happens to the equilibrium price?','It rises',['It falls','It stays the same','It becomes zero'],'Supply shifts left.');
  add('The product’s own price rises. How is this shown?','As a movement along the demand curve',['As a shift of the demand curve to the left','As a shift of the supply curve','It cannot be shown'],'Own-price changes move along the curve.');
  add('What does the law of demand state?','A higher price lowers the quantity demanded',['A higher price raises the quantity demanded','Demand always equals supply','Prices never change'],'Hence the negative slope.');
  add('What does it mean that the market clears?','Quantity demanded equals quantity supplied',['All goods are sold below cost','The price is zero','Supply exceeds demand'],'Stated in the text.');
  add(`Supply becomes more responsive: Q_s = ${c?c+' + ':''}${2*d}P. What is the new equilibrium price?`,`${N((a-c)/(b+2*d))} €`,[`${P} €`,`${N((a-c)/(b+d)*2)} €`,`${N((a-c)/b)} €`],`(${a} − ${c})/(${b} + ${2*d}).`);
  add(`Which is greater at a price of ${Pc} €?`,'Quantity demanded',['Quantity supplied','They are equal','It depends on income'],'Below equilibrium demand exceeds supply.');
  return {title:'Market equilibrium',html,pool}}});
