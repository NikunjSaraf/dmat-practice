// ===== LEGACY General Academic templates (v1/v2): kept only so older attempts rebuild exactly for review =====

const GA_V1=[
// 1 EOQ
{id:'eoq',area:'Business administration',build(r){
  let D,S,H,Q,n;for(;;){Q=pick(r,[100,150,200,250,300,400]);H=pick(r,[2,4,5,8,10]);n=pick(r,[4,5,8,10,12,20]);D=n*Q;S=Q*H/(2*n);if(Number.isInteger(S)&&S>=5)break}
  const html=`<p>A laboratory distributor decides how many units to purchase in each order. Annual demand D is known, constant and spread evenly over the year. Each delivery arrives at once when stock reaches zero, so inventory falls linearly from Q to zero and averages Q/2.</p><p>Every order incurs a fixed cost S, independent of its size. The annual holding cost H applies to each unit of average inventory. The unit purchase price does not depend on order size; there are no discounts or shortages.</p><p>Annual ordering cost = (D/Q) × S. Annual holding cost = (Q/2) × H. Total relevant cost C(Q) = DS/Q + HQ/2. The optimal order quantity is Q* = √(2DS/H). At Q*, annual ordering and holding costs are equal.</p>`+tbl([['Annual demand D',`${N(D)} units/year`],['Fixed ordering cost S',`${S} currency units/order`],['Holding cost H',`${H} currency units/unit/year`]],['Input','Value'])+`<p>Each question uses the base data unless it describes a change.</p>`;
  const qs=[
   mcq(r,'What is the optimal order quantity Q*?',`${Q} units`,[`${Q*2} units`,`${Q/2} units`,`${Math.round(Math.sqrt(D*S/H))} units`],`Q* = √(2·${D}·${S}/${H}) = √${2*D*S/H} = ${Q}.`),
   mcq(r,'How many orders per year does the base model require at Q*?',`${n}`,[`${n*2}`,`${n/2}`,`${Q/n}`],`Orders = D/Q* = ${D}/${Q} = ${n}.`),
   mcq(r,'What is the annual ordering cost at Q*?',`${n*S} currency units`,[`${n*S*2} currency units`,`${S} currency units`,`${Q*H} currency units`],`(D/Q*)·S = ${n}·${S} = ${n*S}. It equals the holding cost (Q*/2)·H = ${Q/2}·${H} = ${Q*H/2}.`),
   mcq(r,'What is the average inventory when ordering Q* each time?',`${Q/2} units`,[`${Q} units`,`${Q*2} units`,`${Q/4} units`],'Inventory falls linearly from Q* to 0, so the average is Q*/2.'),
   mcq(r,'If annual demand becomes nine times the base demand and other inputs stay fixed, what happens to Q*?','It triples',['It becomes nine times larger','It becomes one third','It stays the same'],'Q* ∝ √D, and √9 = 3.'),
   mcq(r,'If H becomes four times its base value and other inputs stay fixed, what happens to Q*?','It halves',['It quadruples','It doubles','It falls to one quarter'],'Q* ∝ 1/√H, and 1/√4 = 1/2.'),
   mcq(r,'At Q*, how do annual ordering costs and annual holding costs compare?','They are equal',['Ordering costs are twice holding costs','Holding costs are twice ordering costs','It depends on the unit price'],'The text states that at Q* the two cost components are equal (this is where C(Q) is minimal).'),
   mcq(r,'Why is the unit purchase cost excluded from C(Q)?','With constant demand and price it does not depend on Q',['It is included in H','It is always zero','Purchases are paid by the customer'],'Annual purchase cost = D × price, which is the same whatever Q is chosen, so it cannot change the optimum.')];
  return {title:'Optimal order quantity',html,qs}}},
// 2 Hydrostatics
{id:'hydro',area:'Engineering',build(r){
  const h=pick(r,[20,30,40,50]),V=pick(r,[2,3,4,5]),rb=pick(r,[400,600,700,800]),p=pick(r,[2,3,4]),bv=pick(r,[6,8,10,12]),bd=pick(r,[10,30]),p2=p+pick(r,[1,2]);
  const html=`<p>A marine engineering team studies a tank, a submerged instrument and a water pump. Treat water as incompressible with density ρ = 1,000 kg/m³ and use g = 10 m/s². Surface atmospheric pressure is p₀ = 100,000 Pa = 1 bar.</p><p>At depth h, absolute pressure is p = p₀ + ρgh; gauge pressure is p − p₀. Pressure depends on depth and fluid density, not on the vessel's shape. With these values, gauge pressure rises by 1 bar per 10 m.</p><p>The buoyant force equals the weight of displaced water: F_B = ρgV. A body floating without support has buoyancy equal to its weight mg. An object less dense than water floats; its submerged fraction is its density divided by water density.</p>`+tbl([['Instrument depth',`${h} m`],['Fully submerged, neutrally buoyant instrument volume',`${V} m³`],['Floating block density',`${rb} kg/m³`],['Pump delivery gauge pressure',`${p} bar`]],['Quantity','Value'])+`<p>For the pump, source and receiving tank are open to the atmosphere; ignore friction and flow speed. For a sealed air bubble assume fixed temperature and pV = constant using absolute pressure.</p>`;
  const qs=[
   mcq(r,'What is the buoyant force on the fully submerged instrument?',`${V*10} kN`,[`${V} kN`,`${V*100} kN`,`${V*10} N`],`F_B = ρgV = 1000·10·${V} = ${V*10000} N = ${V*10} kN.`),
   mcq(r,'What is the mass of the neutrally buoyant instrument?',`${V*1000} kg`,[`${V*100} kg`,`${V*10000} kg`,`${V} kg`],`Neutral buoyancy: mg = ρgV → m = ρV = ${V*1000} kg.`),
   mcq(r,'What is the absolute pressure at the instrument depth?',`${1+h/10} bar`,[`${h/10} bar`,`${2+h/10} bar`,`${h} bar`],`Gauge = ${h}/10 = ${h/10} bar; absolute = 1 + ${h/10} = ${1+h/10} bar.`),
   mcq(r,`An air bubble has volume ${bv} cm³ at the surface. What is its volume at ${bd} m depth?`,`${N(bv/(1+bd/10))} cm³`,[`${N(bv*(1+bd/10))} cm³`,`${N(bv/(bd/10))} cm³`,`${bv} cm³`],`Absolute pressure goes from 1 bar to ${1+bd/10} bar, so V = ${bv}/${1+bd/10}.`),
   mcq(r,'Two points at the same depth lie in differently shaped vessels of water with the same surface pressure. How do their pressures compare?','They are equal',['The wider vessel has higher pressure','The narrower vessel has higher pressure','It depends on the total water volume'],'Pressure depends only on depth, density and surface pressure.'),
   mcq(r,'An object of volume V has a mass greater than 1,000 × V kg. What happens when it is released in the tank?','It sinks',['It floats partly submerged','It stays suspended','It rises to the surface'],'Its density exceeds 1,000 kg/m³, so its weight exceeds the maximum buoyant force.'),
   mcq(r,`If the pump delivery gauge pressure is increased to ${p2} bar, what is the maximum ideal delivery height?`,`${p2*10} m`,[`${p2} m`,`${(p2+1)*10} m`,`${p*10} m`],`Each bar of gauge pressure supports 10 m of water: ${p2}·10 = ${p2*10} m.`),
   mcq(r,'What fraction of the floating block is submerged?',`${rb/10}%`,[`${100-rb/10}%`,'100%','50%'],`Fraction = ${rb}/1000 = ${rb/1000}.`)];
  return {title:'Hydrostatics',html,qs}}},
// 3 Vectors
{id:'vec',area:'Mathematics',build(r){
  const A=pick(r,[[6,8,0],[3,4,0],[2,3,6],[1,2,2],[4,4,7],[2,6,9]]),Bz=pick(r,[2,3,4,5]),b=[0,0,Bz],c=[pick(r,[1,2]),0,0];
  const len=v=>Math.round(Math.sqrt(v[0]**2+v[1]**2+v[2]**2)*1000)/1000;
  const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
  const dot=(u,v)=>u[0]*v[0]+u[1]*v[1]+u[2]*v[2];const vs=v=>`(${v.join(', ')})`;
  const vol=Math.abs(dot(cross(A,b),c));
  const html=`<p>An engineering team describes displacements with three-dimensional vectors. Components add or subtract separately; multiplying by a scalar multiplies each component.</p><p>For a = (a₁, a₂, a₃), its length is |a| = √(a₁² + a₂² + a₃²). The dot product is a · b = a₁b₁ + a₂b₂ + a₃b₃ = |a||b| cos θ; two non-zero vectors with zero dot product are perpendicular.</p><p>The cross product a × b = (a₂b₃ − a₃b₂, a₃b₁ − a₁b₃, a₁b₂ − a₂b₁) has a length equal to the area of the parallelogram spanned by a and b. The absolute triple product |(a × b) · c| equals the volume of the parallelepiped spanned by the three vectors. All components are in metres.</p>`+tbl([['a',vs(A)],['b',vs(b)],['c',vs(c)]],['Vector','Components']);
  const twoAmb=A.map((x,i)=>2*x-b[i]),apc=A.map((x,i)=>x+2*c[i]);
  const qs=[
   mcq(r,'What is 2a − b?',vs(twoAmb),[vs(A.map((x,i)=>2*x+b[i])),vs(A.map((x,i)=>2*(x-b[i]))),vs(A.map((x,i)=>x-b[i]))],'Double each component of a, then subtract b component-wise.'),
   mcq(r,'What is the length of a?',`${len(A)} m`,[`${A[0]+A[1]+A[2]} m`,`${A[0]**2+A[1]**2+A[2]**2} m`,`${len(A)+1} m`],`√(${A.map(x=>x+'²').join(' + ')}) = √${A[0]**2+A[1]**2+A[2]**2} = ${len(A)}.`),
   mcq(r,'What is the dot product a · c?',`${dot(A,c)} m²`,[`${dot(A,c)+A[1]} m²`,`${A[0]+c[0]} m²`,'0 m²'],`a · c = ${A[0]}·${c[0]} + ${A[1]}·0 + ${A[2]}·0 = ${dot(A,c)}.`),
   mcq(r,'What is a + 2c?',vs(apc),[vs(A.map((x,i)=>2*x+c[i])),vs(A.map((x,i)=>x+c[i])),vs([A[0],A[1]+2*c[0],A[2]])],'Add 2c = ('+2*c[0]+', 0, 0) component-wise.'),
   mcq(r,'What is the length of b?',`${Bz} m`,[`${Bz**2} m`,'0 m',`${Bz*2} m`],`|b| = √(0 + 0 + ${Bz}²) = ${Bz}.`),
   mcq(r,'What volume is spanned by a, b and c?',`${vol} m³`,[`${vol*2} m³`,`${dot(A,c)} m³`,`${len(cross(A,b))} m³`],`a × b = ${vs(cross(A,b))}; dotted with c gives ${dot(cross(A,b),c)}; absolute value ${vol}.`),
   mcq(r,'Are b and c perpendicular?','Yes, their dot product is 0',['No, their dot product is positive','No, they have different lengths','Only if a is the zero vector'],'b · c = 0·'+c[0]+' + 0 + '+Bz+'·0 = 0.')];
  return {title:'Vector calculations',html,qs}}},
// 4 Interest
{id:'fin',area:'Economics',build(r){
  const P=pick(r,[1000,2000,5000,10000]),i=pick(r,[5,10,20]),n=pick(r,[3,4,5]);const g=1+i/100;
  const html=`<p>A savings bank offers two products. With <b>simple interest</b>, interest each year is a fixed share i of the original principal P, so after n years the balance is P(1 + n·i). With <b>compound interest</b>, interest is added to the balance at each year-end and earns interest itself, so the balance is P(1 + i)ⁿ.</p><p>The present value of an amount F due in t years is F/(1 + i)ᵗ. The real interest rate is approximately the nominal rate minus inflation. The "rule of 72" estimates that money doubles after about 72/(interest rate in %) years under compounding.</p>`+tbl([['Principal P',`${N(P)} €`],['Annual interest rate i',`${i}%`],['Horizon n',`${n} years`]],['Item','Value']);
  const qs=[
   mcq(r,`Under simple interest, how much total interest is earned over ${n} years?`,`${N(P*i/100*n)} €`,[`${N(P*(g**n-1))} €`,`${N(P*i/100)} €`,`${N(P*(1+i/100*n))} €`],`P·i·n = ${P}·${i/100}·${n}.`),
   mcq(r,'Under compounding, what is the balance after 2 years?',`${N(P*g*g)} €`,[`${N(P*(1+2*i/100))} €`,`${N(P*g)} €`,`${N(P*g*g*g)} €`],`${P}·${g}² = ${N(P*g*g)}.`),
   mcq(r,'Under compounding, how much interest is earned in year 2 alone?',`${N(P*g*i/100)} €`,[`${N(P*i/100)} €`,`${N(P*g*g)} €`,`${N(2*P*i/100)} €`],`Year-2 interest = balance after year 1 × i = ${N(P*g)}·${i/100}.`),
   mcq(r,'Using the rule of 72, roughly how many years does it take to double the money under compounding?',`${72/i} years`,[`${100/i} years`,`${72*i/100} years`,`${N(72/i/2)} years`],`72/${i} = ${72/i}.`),
   mcq(r,`What is the present value of ${N(P*g)} € due in one year?`,`${N(P)} €`,[`${N(P*g*g)} €`,`${N(P*g*(1-i/100))} €`,`${N(P*g)} €`],`${N(P*g)}/${g} = ${N(P)}.`),
   mcq(r,`If inflation is ${i}% per year, what is the approximate real interest rate?`,'0%',[`${i}%`,`${2*i}%`,`−${i}%`],'Real ≈ nominal − inflation.'),
   mcq(r,'For the same P, i and n > 1, which product yields more?','Compound interest',['Simple interest','They yield the same','It depends on the principal'],'Compounding also earns interest on past interest.')];
  return {title:'Interest and present value',html,qs}}},
// 5 Kinematics
{id:'kin',area:'Physics',build(r){
  const a=pick(r,[2,3,4,5]),t=pick(r,[4,5,6,8,10]),d=pick(r,[4,5,8,10]);const v=a*t;
  const html=`<p>A test vehicle starts from rest on a straight track. It accelerates uniformly with acceleration a for a time t, then drives at the speed reached, and finally brakes uniformly with deceleration d until it stops.</p><p>For uniform acceleration from rest: v = a·t and distance s = ½·a·t². Average speed during uniform acceleration from rest is v/2. For braking from speed v with constant deceleration d, the stopping time is v/d and the braking distance is v²/(2d).</p>`+tbl([['Acceleration a',`${a} m/s²`],['Acceleration time t',`${t} s`],['Braking deceleration d',`${d} m/s²`]],['Quantity','Value']);
  const qs=[
   mcq(r,'What speed does the vehicle reach at the end of the acceleration phase?',`${v} m/s`,[`${v/2} m/s`,`${a+t} m/s`,`${v*2} m/s`],`v = a·t = ${a}·${t}.`),
   mcq(r,'What distance is covered during the acceleration phase?',`${a*t*t/2} m`,[`${a*t*t} m`,`${v} m`,`${a*t*t/4} m`],`s = ½·${a}·${t}² = ${a*t*t/2} m.`),
   mcq(r,'What is the average speed during the acceleration phase?',`${v/2} m/s`,[`${v} m/s`,`${v/4} m/s`,`${a} m/s`],'From rest with constant acceleration, average speed = v/2.'),
   mcq(r,'How long does braking take?',`${N(v/d)} s`,[`${N(v*d)} s`,`${N(v/d/2)} s`,`${N(d/v)} s`],`t = v/d = ${v}/${d}.`),
   mcq(r,'What is the braking distance?',`${N(v*v/(2*d))} m`,[`${N(v*v/d)} m`,`${N(v/(2*d))} m`,`${N(v*d/2)} m`],`v²/(2d) = ${v*v}/${2*d}.`),
   mcq(r,'If the cruising speed were doubled with the same deceleration, how would the braking distance change?','It would be four times as long',['It would double','It would stay the same','It would halve'],'Braking distance ∝ v².')];
  return {title:'Motion on a test track',html,qs}}},
// 6 Circuits
{id:'circ',area:'Engineering',build(r){
  const [R1,R2,Rp]=pick(r,[[3,6,2],[4,12,3],[6,12,4],[10,15,6],[20,30,12],[12,24,8]]);const k=pick(r,[1,2,3]);const U=k*(R1+R2);const I=U/(R1+R2);
  const html=`<p>In a simple DC circuit, Ohm's law states U = R·I. Resistors in <b>series</b> add: R = R₁ + R₂; the same current flows through each, and the supply voltage divides in proportion to the resistances. Resistors in <b>parallel</b> share the same voltage; their combined resistance is R = R₁R₂/(R₁ + R₂), which is smaller than either. Electrical power is P = U·I = I²R.</p>`+tbl([['Supply voltage U',`${U} V`],['Resistor R₁',`${R1} Ω`],['Resistor R₂',`${R2} Ω`]],['Component','Value']);
  const qs=[
   mcq(r,'What is the total resistance when R₁ and R₂ are in series?',`${R1+R2} Ω`,[`${Rp} Ω`,`${R1*R2} Ω`,`${Math.abs(R2-R1)} Ω`],'Series resistances add.'),
   mcq(r,'What current flows in the series circuit?',`${N(I)} A`,[`${N(U/Rp)} A`,`${N(U/R1)} A`,`${N(U*(R1+R2))} A`],`I = ${U}/${R1+R2}.`),
   mcq(r,'In the series circuit, what is the voltage across R₁?',`${N(I*R1)} V`,[`${N(I*R2)} V`,`${U} V`,`${N(U/2)} V`],`U₁ = I·R₁ = ${N(I)}·${R1}.`),
   mcq(r,'What is the combined resistance when R₁ and R₂ are in parallel?',`${Rp} Ω`,[`${R1+R2} Ω`,`${N((R1+R2)/2)} Ω`,`${R1} Ω`],`${R1}·${R2}/(${R1}+${R2}) = ${Rp}.`),
   mcq(r,'What total power does the series circuit draw?',`${N(U*I)} W`,[`${N(U*U/Rp)} W`,`${N(I*R1)} W`,`${N(U/I)} W`],`P = U·I = ${U}·${N(I)}.`),
   mcq(r,'If the supply voltage doubles and the resistors are unchanged, what happens to the series current?','It doubles',['It halves','It quadruples','It stays the same'],'I = U/R with R fixed.'),
   mcq(r,'Which statement about the parallel connection is correct?','Both resistors have the full supply voltage',['Both resistors carry the same current','The combined resistance exceeds R₂','The current through R₂ is larger than through R₁'],`In parallel the voltage is shared; the smaller resistor (${R1} Ω) carries more current.`)];
  return {title:'Resistor circuits',html,qs}}},
// 7 Supply & demand
{id:'mkt',area:'Economics',build(r){
  let a,b,c,d,P,Q;for(;;){b=pick(r,[2,3,4,5]);d=pick(r,[1,2,3]);P=ri(r,6,20);c=pick(r,[0,10,20]);Q=c+d*P;a=Q+b*P;if(a<=200)break}
  const Pc=P-pick(r,[2,3,4]),Ph=P+pick(r,[2,3]);
  const html=`<p>In a competitive market for a regional product, the quantity demanded and the quantity supplied (in thousand units per month) depend on the price P (€):</p><p>Demand: Q<sub>d</sub> = ${a} − ${b}P &nbsp;&nbsp; Supply: Q<sub>s</sub> = ${c?c+' + ':''}${d}P</p><p>The market is in equilibrium when Q<sub>d</sub> = Q<sub>s</sub>. If the price is held below equilibrium (a price ceiling), the gap between demand and supply is a shortage; if it is held above, the gap is a surplus. A rise in consumer income shifts the demand curve to the right.</p>`;
  const qs=[
   mcq(r,'What is the equilibrium price?',`${P} €`,[`${P+2} €`,`${P-1} €`,`${N(a/b)} €`],`${a} − ${b}P = ${c} + ${d}P → P = ${a-c}/${b+d} = ${P}.`),
   mcq(r,'What is the equilibrium quantity?',`${Q} thousand units`,[`${a} thousand units`,`${Q+b} thousand units`,`${N(Q/2)} thousand units`],`Q = ${c} + ${d}·${P} = ${Q}.`),
   mcq(r,`A price ceiling of ${Pc} € is imposed. How large is the shortage?`,`${(a-b*Pc)-(c+d*Pc)} thousand units`,[`${a-b*Pc} thousand units`,`${c+d*Pc} thousand units`,`${P-Pc} thousand units`],`Q_d = ${a-b*Pc}, Q_s = ${c+d*Pc}; shortage = ${(a-b*Pc)-(c+d*Pc)}.`),
   mcq(r,`At a price of ${Ph} €, what is the situation?`,`A surplus of ${(c+d*Ph)-(a-b*Ph)} thousand units`,[`A shortage of ${(c+d*Ph)-(a-b*Ph)} thousand units`,'Equilibrium',`A surplus of ${c+d*Ph} thousand units`],`Q_s = ${c+d*Ph} > Q_d = ${a-b*Ph}.`),
   mcq(r,'Consumer incomes rise and the product is a normal good. What happens to the equilibrium price and quantity?','Both rise',['Price rises, quantity falls','Both fall','Price falls, quantity rises'],'Demand shifts right along an unchanged upward-sloping supply curve.'),
   mcq(r,'By how much does quantity demanded change when the price rises by 1 €?',`It falls by ${b} thousand units`,[`It rises by ${d} thousand units`,`It falls by ${d} thousand units`,`It falls by ${b+d} thousand units`],`The slope of demand is −${b}.`)];
  return {title:'Market equilibrium',html,qs}}},
// 8 Probability
{id:'prob',area:'Mathematics',build(r){
  const R=ri(r,3,7),B=ri(r,2,6),n=R+B;
  const html=`<p>A quality-control box contains ${R} red (defective) and ${B} blue (intact) parts, ${n} in total. Parts are drawn at random. Without replacement, a drawn part is not put back, so later probabilities change; with replacement, each draw is independent.</p><p>For independent events P(A and B) = P(A)·P(B). For dependent events P(A and B) = P(A)·P(B | A). The probability of "at least one" is 1 minus the probability of "none".</p>`;
  const pbr=frac(R*(R-1),n*(n-1));
  const qs=[
   mcq(r,'What is the probability that the first part drawn is red?',frac(R,n),[frac(B,n),frac(R,B),frac(1,R)],`${R} of ${n} parts are red.`),
   mcq(r,'Without replacement, what is the probability that two draws are both red?',pbr,[frac(R*R,n*n),frac(R,n),frac(R*(R-1),n*n)],`(${R}/${n})·(${R-1}/${n-1}).`),
   mcq(r,'Without replacement, what is the probability that at least one of two draws is blue?',frac(n*(n-1)-R*(R-1),n*(n-1)),[frac(B*(B-1),n*(n-1)),frac(B,n),frac(n*n-R*R,n*n)],`1 − P(both red) = 1 − ${pbr}.`),
   mcq(r,'With replacement, what is the probability that two draws are both red?',frac(R*R,n*n),[pbr,frac(2*R,n),frac(R,n)],`(${R}/${n})².`),
   mcq(r,'Without replacement, given that the first part was red, what is the probability that the second is red?',frac(R-1,n-1),[frac(R,n),frac(R-1,n),frac(R,n-1)],`${R-1} red parts remain among ${n-1}.`),
   mcq(r,'Which statement about drawing without replacement is correct?','The outcomes of successive draws are dependent',['Successive draws are independent','The probability of red is the same on every draw given the first result','It is impossible to draw two blue parts'],'Removing a part changes the composition of the box.')];
  return {title:'Sampling from a box',html,qs}}},
// 9 Statistics
{id:'stat',area:'Social sciences',build(r){
  let xs;for(;;){xs=Array.from({length:7},()=>ri(r,2,20));if(xs.reduce((a,b)=>a+b,0)%7===0&&new Set(xs).size>=5)break}
  const s=xs.slice().sort((a,b)=>a-b),mean=xs.reduce((a,b)=>a+b,0)/7,med=s[3],rng=s[6]-s[0];
  const html=`<p>A survey team recorded the weekly study hours of seven students:</p><p class="data">${xs.join(', ')}</p><p>The <b>mean</b> is the sum divided by the number of values. The <b>median</b> is the middle value of the sorted data. The <b>range</b> is maximum minus minimum. The standard deviation measures spread around the mean; adding the same constant to every value shifts the mean but leaves the spread unchanged, while multiplying every value by a constant multiplies both by that constant. The median is less sensitive to extreme values than the mean.</p>`;
  const qs=[
   mcq(r,'What is the mean number of hours?',`${mean}`,[`${med}`,`${mean+1}`,`${N((s[0]+s[6])/2)}`],`Sum = ${mean*7}; ${mean*7}/7 = ${mean}.`),
   mcq(r,'What is the median?',`${med}`,[`${xs[3]}`,`${mean}`,`${s[2]}`],`Sorted: ${s.join(', ')}; the 4th value is ${med}.`),
   mcq(r,'What is the range?',`${rng}`,[`${s[6]}`,`${rng+1}`,`${s[5]-s[1]}`],`${s[6]} − ${s[0]} = ${rng}.`),
   mcq(r,'Every student studies 2 more hours per week. What happens to the standard deviation?','It stays the same',['It increases by 2','It doubles','It decreases'],'Adding a constant shifts all values equally.'),
   mcq(r,'All hours are converted to half-hours (each value doubled). What happens to the mean?','It doubles',['It stays the same','It increases by 2','It halves'],'Multiplying every value by 2 multiplies the mean by 2.'),
   mcq(r,`The largest value (${s[6]}) is replaced by ${s[6]+40}. Which measure stays the same?`,'The median',['The mean','The range','The standard deviation'],'The middle value is unaffected by changing the maximum.')];
  return {title:'Descriptive statistics',html,qs}}},
// 10 Decay / growth
{id:'decay',area:'Natural sciences',build(r){
  const T=pick(r,[3,5,6,8,12]),N0=pick(r,[800,1600,3200,6400]),dbl=pick(r,[20,30]),B0=pick(r,[100,500]);
  const html=`<p>A radioactive tracer used in a laboratory decays with a half-life of ${T} hours: after each half-life, half of the remaining nuclei are left. The amount after time t is N(t) = N₀·(1/2)^(t/T).</p><p>A bacterial culture, by contrast, doubles its population every ${dbl} minutes under ideal conditions: B(t) = B₀·2^(t/${dbl}). Both processes are exponential: equal time steps multiply the quantity by the same factor.</p>`+tbl([['Initial tracer amount N₀',`${N0} units`],['Half-life T',`${T} h`],['Initial bacteria B₀',`${B0} cells`],['Doubling time',`${dbl} min`]],['Quantity','Value']);
  const qs=[
   mcq(r,`How much tracer remains after ${2*T} hours?`,`${N0/4} units`,[`${N0/2} units`,`${N0/8} units`,`${N0-2*T} units`],`${2*T} h = 2 half-lives → N₀/4.`),
   mcq(r,`What fraction of the tracer remains after ${3*T} hours?`,'1/8',['1/3','1/6','1/9'],'(1/2)³.'),
   mcq(r,'After how many hours has the tracer fallen to 1/16 of its initial amount?',`${4*T} h`,[`${16*T} h`,`${8*T} h`,`${2*T} h`],`1/16 = (1/2)⁴ → 4 half-lives.`),
   mcq(r,`How many bacteria are present after ${3*dbl} minutes?`,`${B0*8} cells`,[`${B0*6} cells`,`${B0*3} cells`,`${B0*9} cells`],`3 doublings: ×8.`),
   mcq(r,'Roughly how many half-lives are needed until less than 1% of the tracer remains?','7',['3','5','100'],'(1/2)⁶ ≈ 1.6%, (1/2)⁷ ≈ 0.8%.'),
   mcq(r,'Which statement describes both processes correctly?','In equal time intervals the quantity changes by the same factor',['In equal time intervals the quantity changes by the same amount','Both quantities eventually reach zero','Both grow without limit'],'That is the definition of exponential change.')];
  return {title:'Exponential decay and growth',html,qs}}},
// 11 Algorithms
{id:'algo',area:'Computational sciences',build(r){
  const k=pick(r,[10,12,16,20]),n=2**k,m=pick(r,[37,45,52,90,100,130]);
  const bits=Math.ceil(Math.log2(m)),t=pick(r,[2,3,4]);
  const html=`<p>A software team compares search strategies on a sorted list of n = ${N(n)} records (n = 2^${k}). <b>Linear search</b> checks records one by one; in the worst case it inspects all n records. <b>Binary search</b> compares the key with the middle record and discards the half that cannot contain it; each comparison halves the remaining range, so about log₂(n) halvings reduce the range to a single record.</p><p>An algorithm with two nested loops over the list needs time proportional to n² ("quadratic"). To encode m distinct values in binary, ⌈log₂ m⌉ bits are needed.</p>`;
  const qs=[
   mcq(r,'In the worst case, how many records does linear search inspect?',N(n),[`${k}`,N(n/2),N(n*n)],'Worst case: every record.'),
   mcq(r,'About how many halvings does binary search need to reduce the range to a single record?',`${k}`,[N(n/2),`${2*k}`,`${k*k}`],`log₂(2^${k}) = ${k}.`),
   mcq(r,'If the list grows to 2n records, how does the number of binary-search halvings change?','It increases by 1',['It doubles','It stays the same','It increases by n'],'log₂(2n) = log₂(n) + 1.'),
   mcq(r,`A quadratic algorithm takes 1 second for the list. About how long would it take if n grew ${t}-fold?`,`${t*t} seconds`,[`${t} seconds`,`${2**t} seconds`,`${t*t*t} seconds`],`Time ∝ n²: ${t}² = ${t*t}.`),
   mcq(r,`How many bits are needed to give each of ${m} sensors a distinct binary ID?`,`${bits}`,[`${bits-1}`,`${bits+1}`,`${m}`],`2^${bits-1} = ${2**(bits-1)} < ${m} ≤ 2^${bits} = ${2**bits}.`),
   mcq(r,'What must be true of the list for binary search to work?','It must be sorted',['It must contain a power-of-two number of records','It must contain no duplicates','It must be stored on disk'],'Discarding half the range relies on order.')];
  return {title:'Search algorithms',html,qs}}},
// 12 Chemistry
{id:'chem',area:'Natural sciences',build(r){
  const m=pick(r,[4,8,10,20,40]),V=pick(r,[0.5,1,2]),Mm=40;const nmol=m/Mm,c=nmol/V,f=pick(r,[2,4,5,10]);
  const html=`<p>A chemistry lab prepares sodium hydroxide (NaOH, molar mass 40 g/mol) solutions. The amount of substance is n = m/M. The molar concentration is c = n/V. When a solution is diluted with water, the amount of solute stays constant: c₁V₁ = c₂V₂. NaOH reacts with hydrochloric acid (HCl) in a 1:1 molar ratio.</p>`+tbl([['Mass of NaOH dissolved',`${m} g`],['Final solution volume',`${V} L`]],['Item','Value']);
  const qs=[
   mcq(r,'How many moles of NaOH are dissolved?',`${N(nmol)} mol`,[`${N(m*Mm)} mol`,`${N(nmol*2)} mol`,`${N(Mm/m)} mol`],`${m}/40.`),
   mcq(r,'What is the concentration of the solution?',`${N(c)} mol/L`,[`${N(nmol*V)} mol/L`,`${N(c*2)} mol/L`,`${N(m/V)} mol/L`],`c = ${N(nmol)}/${V}.`),
   mcq(r,`The solution is diluted to ${f} times its volume. What is the new concentration?`,`${N(c/f)} mol/L`,[`${N(c*f)} mol/L`,`${N(c-f/10)} mol/L`,`${N(c)} mol/L`],'c₂ = c₁/'+f+'.'),
   mcq(r,'How many moles of HCl are needed to neutralise the whole solution?',`${N(nmol)} mol`,[`${N(nmol*2)} mol`,`${N(nmol/2)} mol`,`${N(c)} mol`],'1:1 ratio.'),
   mcq(r,`Which mass of NaOH would make 1 L of a ${N(2*c)} mol/L solution?`,`${N(2*c*40)} g`,[`${N(2*c)} g`,`${N(c*40)} g`,`${N(2*c*40/V)} g`],`n = ${N(2*c)} mol → m = n·40.`),
   mcq(r,'During dilution, which quantity stays constant?','The amount of NaOH in moles',['The concentration','The volume','The ratio of NaOH to water'],'Only water is added.')];
  return {title:'Solutions and dilution',html,qs}}},
// 13 Break-even
{id:'be',area:'Business administration',build(r){
  const p=pick(r,[20,25,30,40,50]),v=p-pick(r,[5,10]),cm=p-v,BE=pick(r,[1000,2000,3000,4000]),F=BE*cm,q=BE+pick(r,[500,1000]),tp=pick(r,[5000,10000]);
  const html=`<p>A start-up sells one product. Fixed costs F (rent, salaries) are incurred regardless of output. Each unit has a selling price p and variable cost v. The <b>contribution margin</b> per unit is p − v. Profit = q·(p − v) − F. The <b>break-even quantity</b>, where profit is zero, is F/(p − v). The <b>margin of safety</b> is the amount by which planned sales exceed the break-even quantity.</p>`+tbl([['Fixed costs F',`${N(F)} € per year`],['Price p',`${p} € per unit`],['Variable cost v',`${v} € per unit`],['Planned sales',`${N(q)} units per year`]],['Item','Value']);
  const qs=[
   mcq(r,'What is the contribution margin per unit?',`${cm} €`,[`${p} €`,`${v} €`,`${p+v} €`],`${p} − ${v}.`),
   mcq(r,'What is the break-even quantity?',`${N(BE)} units`,[`${N(F/p)} units`,`${N(F/v)} units`,`${N(BE*2)} units`],`${N(F)}/${cm}.`),
   mcq(r,'What profit results from the planned sales?',`${N((q-BE)*cm)} €`,[`${N(q*cm)} €`,`${N(q*p-F)} €`,`${N((q-BE)*p)} €`],`(${N(q)} − ${N(BE)})·${cm}.`),
   mcq(r,'What is the margin of safety in units?',`${N(q-BE)} units`,[`${N(q)} units`,`${N(BE)} units`,`${N(q+BE)} units`],'Planned − break-even.'),
   mcq(r,`How many units must be sold for a profit of ${N(tp)} €?`,`${N(BE+tp/cm)} units`,[`${N(BE+tp/p)} units`,`${N(tp/cm)} units`,`${N((F+tp)/p)} units`],`(F + ${N(tp)})/${cm}.`),
   mcq(r,'If the price rises while costs stay the same, what happens to the break-even quantity?','It falls',['It rises','It stays the same','It becomes negative'],'A higher margin covers F with fewer units.')];
  return {title:'Break-even analysis',html,qs}}},
// 14 Research methods (conceptual)
{id:'research',area:'Social sciences',build(r){
  const nA=pick(r,[400,600,1200]),nB=pick(r,[8,12,15]);
  const html=`<p>A university team studies education and income. It wants to know both <i>whether</i> two factors are related and <i>how</i> an outcome comes about. A causal relationship concerns whether a factor contributes to an outcome; a causal mechanism concerns the process connecting them. An observed association alone does not establish causation.</p><p>A <b>quantitative</b> strategy usually tests predefined hypotheses with standardised measurements and statistical analysis. Suitable sampling and adequate sample size matter, but a large sample alone cannot remove selection bias or establish causality. A <b>qualitative</b> strategy examines one or a few cases in depth to understand mechanisms, meanings and conditions. It can generate theory but does not, by itself, estimate how common a mechanism is in a population.</p><p>Quantitative work usually follows a linear plan; qualitative work can be iterative, with emerging findings guiding further sampling. Changes in either approach must be documented, since changed measures may affect comparability.</p><p><b>Study A</b> surveys ${nA} graduates with a standardised questionnaire and finds a positive association between years of education and income. <b>Study B</b> conducts open interviews with ${nB} graduates about how their studies influenced their careers, adapting questions as themes emerge.</p>`;
  const qs=[
   mcq(r,'Study A finds a positive association. Which conclusion is justified by this finding alone?','Education and income tend to vary together in the sample',['More education causes higher income','Higher income causes more education','The association holds in every country'],'An association alone does not establish causation or its direction.'),
   mcq(r,'Which description best characterises Study A?','Quantitative: standardised measurement of many cases',['Qualitative: in-depth study of few cases','Experimental with random assignment','Iterative theory-generating case study'],'Standardised questionnaire, many respondents, statistical association.'),
   mcq(r,'What is a fundamental limitation of the findings of Study B?','They cannot show how common the mechanisms are in the population',['They cannot describe mechanisms','They have too many respondents','They rely on standardised measures'],'Qualitative evidence does not by itself estimate prevalence.'),
   mcq(r,'In what key respect does Study B differ from Study A?','It can adapt its questions as findings emerge',['It tests a predefined hypothesis statistically','It uses a larger sample','It establishes causality'],'Qualitative work can be iterative.'),
   mcq(r,`Could doubling Study A's sample from ${nA} to ${2*nA} by itself prove a causal relationship?`,'No; size alone does not remove bias or establish causality',['Yes, larger samples prove causation','Yes, if the association stays positive','No, because the sample becomes too large to analyse'],'Stated directly in the text.'),
   mcq(r,'Why must procedural changes during data collection be documented in both strategies?','Changed measures may affect comparability of results',['Changes are forbidden in qualitative research','Documentation increases the sample size','It turns associations into causal findings'],'Stated in the text.'),
   mcq(r,'Which research aim fits Study B best?','Understanding how studies shaped individual careers',['Estimating the average income gain per year of study','Testing whether the association is statistically significant','Measuring income in a representative sample'],'Mechanisms and meanings are the strength of qualitative work.')];
  return {title:'Research strategies',html,qs}}},
// 15 Sets & logic
{id:'sets',area:'Mathematics',build(r){
  const Nn=pick(r,[100,120,150,200]),both=pick(r,[10,15,20]),onlyA=pick(r,[20,30,35]),onlyB=pick(r,[15,25,30]);const A=onlyA+both,B=onlyB+both,neither=Nn-onlyA-onlyB-both;
  const html=`<p>A faculty surveys ${Nn} students about two electives: ${A} students take Statistics (S), ${B} take Programming (P), and ${both} take both.</p><p>For two sets, |S ∪ P| = |S| + |P| − |S ∩ P| (inclusion–exclusion). "Only S" means S but not P. The faculty also states a rule: <i>"If a student takes Programming, then the student has a laptop."</i> A conditional "if X then Y" is logically equivalent to its contrapositive "if not Y then not X", but not to its converse "if Y then X".</p>`;
  const qs=[
   mcq(r,'How many students take only Statistics?',`${onlyA}`,[`${A}`,`${both}`,`${A+both}`],`${A} − ${both}.`),
   mcq(r,'How many students take at least one of the two electives?',`${A+B-both}`,[`${A+B}`,`${A+B-2*both}`,`${Nn-both}`],`${A} + ${B} − ${both}.`),
   mcq(r,'How many students take neither elective?',`${neither}`,[`${Nn-A-B}`,`${Nn-A}`,`${neither+both}`],`${Nn} − ${A+B-both}.`),
   mcq(r,'A randomly chosen Statistics student is selected. What is the probability that this student also takes Programming?',frac(both,A),[frac(both,Nn),frac(both,B),frac(A,Nn)],`${both} of the ${A} Statistics students.`),
   mcq(r,'Which statement follows logically from the laptop rule?','A student without a laptop does not take Programming',['A student with a laptop takes Programming','A student who does not take Programming has no laptop','Every student has a laptop'],'That is the contrapositive.'),
   mcq(r,'Which statement is the converse of the laptop rule?','If a student has a laptop, the student takes Programming',['If a student has no laptop, the student does not take Programming','If a student does not take Programming, the student has no laptop','Some Programming students have no laptop'],'The converse swaps condition and conclusion.')];
  return {title:'Sets and conditional statements',html,qs}}},
// 16 Elasticity
{id:'elast',area:'Economics',build(r){
  const P1=pick(r,[10,20,40,50]),dp=pick(r,[10,20,25]),dq=pick(r,[5,10,30,40,50]);const P2=P1*(1+dp/100),Q1=1000,Q2=Q1*(1-dq/100),e=dq/dp;
  const html=`<p>A public transport company raises its ticket price from ${P1} € to ${N(P2)} €. Monthly ticket sales fall from ${N(Q1)} to ${N(Q2)}. The price elasticity of demand is the percentage change in quantity divided by the percentage change in price (both measured from the initial values); its absolute value is used here.</p><p>Demand is <b>elastic</b> if the elasticity exceeds 1 and <b>inelastic</b> if it is below 1. When demand is inelastic, a price rise increases total revenue; when demand is elastic, it reduces revenue. Perfectly inelastic demand means quantity does not respond to price at all.</p>`;
  const R1=P1*Q1,R2=P2*Q2;
  const qs=[
   mcq(r,'By what percentage did the price change?',`+${dp}%`,[`+${N(P2-P1)}%`,`−${dp}%`,`+${N(dp/2)}%`],`(${N(P2)} − ${P1})/${P1}.`),
   mcq(r,'By what percentage did quantity change?',`−${dq}%`,[`−${N(Q1-Q2)}%`,`+${dq}%`,`−${dp}%`],`(${N(Q2)} − ${N(Q1)})/${N(Q1)}.`),
   mcq(r,'What is the (absolute) price elasticity of demand?',`${N(e)}`,[`${N(1/e)}`,`${N(e*2)}`,`${N(dq-dp)}`],`${dq}/${dp}.`),
   mcq(r,'How should demand be classified?',e>1?'Elastic':e<1?'Inelastic':'Unit elastic',e>1?['Inelastic','Unit elastic','Perfectly inelastic']:e<1?['Elastic','Unit elastic','Perfectly elastic']:['Elastic','Inelastic','Perfectly inelastic'],`Elasticity = ${N(e)}.`),
   mcq(r,'What happened to monthly revenue?',R2>R1?`It rose by ${N(R2-R1)} €`:R2<R1?`It fell by ${N(R1-R2)} €`:'It stayed the same',[`It rose by ${N(Math.abs(R2-R1)+P1*10)} €`,`It fell by ${N(Math.abs(R2-R1)+500)} €`,R2===R1?`It rose by ${N(P1*50)} €`:'It stayed the same'],`Before: ${N(R1)} €; after: ${N(P2)}·${N(Q2)} = ${N(R2)} €.`),
   mcq(r,'If demand were perfectly inelastic, what would the price rise do to ticket sales?','Leave them unchanged',['Reduce them to zero','Reduce them by the same percentage as the price rise','Increase them'],'Quantity does not respond to price.')];
  return {title:'Price elasticity',html,qs}}},
// 17 Flowchart
{id:'flow',area:'Computational sciences',build(r){
  const x0=pick(r,[6,7,9,10,12,3]);const seq=[x0];let x=x0;while(x!==1){x=x%2===0?x/2:3*x+1;seq.push(x)}
  const steps=seq.length-1,mx=Math.max(...seq);
  const html=`<p>Flowcharts describe algorithms with standard symbols: <b>ovals</b> mark start and end, <b>rectangles</b> contain actions, <b>diamonds</b> contain yes/no questions, and <b>arrows</b> show the order of steps. An arrow leading back to an earlier step forms a loop.</p><p>A team draws this algorithm: Start → set x = ${x0}, count = 0 → diamond "Is x = 1?" — if yes, go to End. If no → diamond "Is x even?" — if yes, x = x/2; if no, x = 3x + 1. Then count = count + 1, and an arrow leads back to "Is x = 1?".</p>`;
  const qs=[
   mcq(r,'Which symbol contains a yes/no question?','Diamond',['Oval','Rectangle','Arrow'],'Stated in the text.'),
   mcq(r,'What is the value of x after the first pass through the loop?',`${seq[1]}`,[`${x0%2?x0/2:3*x0+1}`,`${x0}`,`${x0+1}`],`${x0} is ${x0%2?'odd → 3x + 1':'even → x/2'} = ${seq[1]}.`),
   mcq(r,'What is the value of x after three passes?',`${seq[3]}`,[`${seq[2]}`,`${seq[4]??1}`,`${seq[3]*2}`],`Sequence: ${seq.slice(0,4).join(' → ')}.`),
   mcq(r,'What is the value of count when the algorithm ends?',`${steps}`,[`${steps+1}`,`${steps-1}`,`${seq.length+2}`],`Sequence: ${seq.join(' → ')}.`),
   mcq(r,'What is the largest value x takes?',`${mx}`,[`${x0}`,`${mx/2}`,`${mx+4}`],`Sequence: ${seq.join(' → ')}.`),
   mcq(r,'How is the loop represented in the flowchart?','By an arrow leading back to an earlier step',['By a second oval','By a rectangle containing "repeat"','By a diamond without exits'],'Stated in the text.')];
  return {title:'Flowchart algorithm',html,qs}}},
];
function genPassageV1(r,tplId){
  const t=GA_V1.find(x=>x.id===tplId);const p=t.build(r);
  let qs=p.qs;if(qs.length>7){const drop=ri(r,0,qs.length-1);qs=qs.filter((_,i)=>i!==drop)}
  return {type:'GA',tpl:t.id,area:t.area,title:p.title,html:p.html,qs}}

// ===== More General Academic templates (humanities + extra areas) =====
GA_V1.push(
// 18 Argument analysis
{id:'arg',area:'Humanities',build(r){
  const x=pick(r,[18,24,30,35]);
  const V=[{title:'Evaluating an argument',
    text:`<p>A city council member argues: "Since the bike-lane pilot began on Main Street a year ago, traffic accidents on that street have fallen by ${x}%. Bike lanes clearly make streets safer. The city should therefore build bike lanes on all of its streets."</p>`,
    concl:'The city should build bike lanes on all of its streets',concD:['Accidents on Main Street fell by '+x+'%','The pilot began a year ago','Bike lanes are popular with cyclists'],
    assum:'Nothing other than the bike lanes caused the fall in accidents, and Main Street is typical of other streets',assD:['Cyclists prefer streets with bike lanes','Accidents had been rising before the pilot','Bike lanes are cheap to build'],
    weak:'A speed camera was installed on Main Street in the same month the pilot began',weakD:['Some drivers dislike bike lanes','Bike lanes in other countries are wider','The pilot cost more than planned'],
    strong:'Comparable streets without new bike lanes saw no fall in accidents over the same year',strongD:['Main Street has many shops','Cycling is healthy','The council voted for the pilot unanimously'],
    flaw:'It generalises from a single case to all streets',flawD:['It relies on an expert who is not neutral','It attacks the person instead of the argument','It uses a definition that changes halfway through'],
    fact:`Accidents on Main Street fell by ${x}% after the pilot began`},
   {title:'Evaluating an argument',
    text:`<p>An HR manager argues: "Employees who attended our optional leadership course received performance ratings ${x}% higher on average than those who did not. The course clearly improves performance. We should therefore make it compulsory for all staff."</p>`,
    concl:'The course should be made compulsory for all staff',concD:[`Attendees' ratings were ${x}% higher`,'The course is optional','Ratings are given every year'],
    assum:'The difference in ratings is caused by the course rather than by who chose to attend',assD:['The course is not too expensive','All managers rate staff the same way','Leadership is important'],
    weak:'Employees who chose the course already had higher ratings before attending it',weakD:['The course takes two days','Some staff found the course boring','Ratings are on a five-point scale'],
    strong:'In a trial where staff were randomly assigned to the course, attendees later improved more than non-attendees',strongD:['Most attendees liked the trainer','The course is offered every month','Other firms run similar courses'],
    flaw:'It treats a correlation from a self-selected group as proof of causation',flawD:['It generalises from one employee','It appeals to tradition','It contradicts its own premise'],
    fact:`Course attendees received ratings ${x}% higher on average`}];
  const v=pick(r,V);
  const html=v.text+`<p>An argument consists of <b>premises</b> (reasons offered) and a <b>conclusion</b> (the claim they are meant to support). An <b>assumption</b> is an unstated premise the argument needs. A statement <b>weakens</b> an argument if it makes the conclusion less likely, and <b>strengthens</b> it if it makes the conclusion more likely, without simply repeating a premise. Observed associations can have other explanations, such as other changes at the same time or differences in who was observed.</p>`;
  const qs=[
   mcq(r,'What is the main conclusion of the argument?',v.concl,v.concD,'The conclusion is the final recommendation; the rest is offered as support.'),
   mcq(r,'Which assumption does the argument rely on?',v.assum,v.assD,'For the evidence to support the conclusion, the observed change must be due to the measure and must carry over.'),
   mcq(r,'Which statement, if true, most weakens the argument?',v.weak,v.weakD,'It offers another explanation for the observed difference.'),
   mcq(r,'Which statement, if true, most strengthens the argument?',v.strong,v.strongD,'A comparison that rules out other explanations supports the causal claim.'),
   mcq(r,'Which flaw best describes the reasoning?',v.flaw,v.flawD,'The evidence comes from one situation or a self-selected group but the conclusion is general and causal.'),
   mcq(r,'Which of these is a reported observation rather than an inference?',v.fact,[v.concl,'The measure caused the improvement','The result would be the same everywhere'],'Only the measured result is observation; the rest is drawn from it.')];
  return {title:v.title,html,qs}}},
// 19 Historical sources
{id:'hist',area:'Humanities',build(r){
  const yr=pick(r,[1889,1902,1911,1924]),town=pick(r,['Lindenfeld','Harrowgate','Oberau','Millbrook']),later=pick(r,[90,110,120]),gadget=pick(r,['a transistor radio','a mobile telephone','television news']);
  const html=`<p>A historian studies a textile workers' strike in ${town} in ${yr}. She uses three sources:</p>`+tbl([['A','Diary of a striking weaver, written during the strike'],['B','Editorial in a newspaper owned by the mill owner, published one week after the strike began'],['C',`School textbook chapter written ${later} years later, summarising the strike`]],['Source','Description'])+`<p>A <b>primary source</b> was created at the time by participants or witnesses; a <b>secondary source</b> interprets events later. Every source has a perspective that shapes what it reports (<b>bias</b>). Historians therefore <b>corroborate</b> claims by checking them against independent sources. A detail that could not have existed at the claimed date (an <b>anachronism</b>) casts doubt on a source's authenticity.</p>`;
  const qs=[
   mcq(r,'Which sources are primary sources?','A and B',['A only','A, B and C','C only'],'A and B were created at the time of the strike; C is a later interpretation.'),
   mcq(r,'What kind of source is C?','A secondary source',['A primary source','An anachronism','A corroborating eyewitness account'],`It was written ${later} years later and summarises other material.`),
   mcq(r,"Why might Source B play down the workers' complaints?","Its owner had an interest in the strike's outcome",['Newspapers never report strikes','It was written too long after the events','Editorials cannot contain facts'],'The source’s perspective (bias) may shape what it reports.'),
   mcq(r,'How could the historian best establish how many workers went on strike?','Compare figures from several independent sources, such as the diary and official records',['Use the figure in the textbook, because it is the most recent','Use the newspaper figure, because it was printed','Average all the numbers she can find regardless of source'],'Corroboration across independent sources is the method described.'),
   mcq(r,'The diary mentions an event that no other source records. What follows?','The event is uncorroborated, but not necessarily false',['The event certainly did not happen','The diary is a forgery','The event must be the most important of the strike'],'Lack of corroboration lowers confidence but does not prove falsehood.'),
   mcq(r,`A page of the diary refers to ${gadget}. What should the historian conclude?`,'That page may not be authentic, because it contains an anachronism',['The diary is more reliable because it is detailed','The strike happened later than recorded','The weaver was unusually wealthy'],`Such a reference could not have been written in ${yr}.`)];
  return {title:'Evaluating historical sources',html,qs}}},
// 20 Ethics
{id:'ethics',area:'Humanities',build(r){
  const n=pick(r,[3,4,5]);
  const html=`<p>Moral philosophers distinguish three main approaches. <b>Consequentialism</b> (for example utilitarianism) judges actions by their outcomes: the right act produces the greatest overall well-being. <b>Deontology</b> judges actions by duties and rules: some acts, such as lying or breaking promises, are wrong even when they would produce better outcomes. <b>Virtue ethics</b> asks what a person of good character (honest, compassionate, just) would do.</p><p>A hospital has one remaining donor organ. Patient X needs it to survive; alternatively, the tissue could be used in a trial expected to help ${n} future patients. The ethics committee hears several arguments.</p>`;
  const qs=[
   mcq(r,`"We should use the tissue for the trial, because helping ${n} patients produces more well-being than helping one." Which approach does this reflect?`,'Consequentialism',['Deontology','Virtue ethics','None of the three'],'It decides by comparing outcomes.'),
   mcq(r,'"Patient X was promised the organ when listed; breaking that promise is wrong whatever the benefits." Which approach does this reflect?','Deontology',['Consequentialism','Virtue ethics','Utilitarianism'],'It appeals to a duty that holds regardless of outcome.'),
   mcq(r,'"A compassionate and fair doctor would not abandon the patient in front of her." Which approach does this reflect?','Virtue ethics',['Deontology','Consequentialism','Utilitarianism'],'It asks what a person of good character would do.'),
   mcq(r,'Which objection is most often raised against utilitarianism?','It can justify sacrificing an individual if this increases total well-being',['It ignores the outcomes of actions','It has no rules at all','It applies only to doctors'],'Because only the total counts, individual rights can be overridden.'),
   mcq(r,'Which objection is most often raised against strict deontology?','Following a rule can lead to clearly worse outcomes',['It considers only outcomes','It depends entirely on character','It cannot forbid any action'],'Rules hold regardless of consequences.'),
   mcq(r,'On which point could a consequentialist and a deontologist agree?','They might both reach the same decision for different reasons',['They always reach the same decision','They agree that outcomes are all that matters','They agree that duties never matter'],'The approaches differ in reasoning, not always in conclusions.')];
  return {title:'Approaches in ethics',html,qs}}},
// 21 Genetics
{id:'gene',area:'Natural sciences',build(r){
  const tr=pick(r,[['seed colour','yellow','green','Y'],['flower colour','purple','white','P'],['pod shape','smooth','wrinkled','S']]);
  const [name,dom,rec,L]=tr;const l=L.toLowerCase();const cross=pick(r,['het','test']);const N=pick(r,[400,800,1200]);
  const pr=cross==='het'?[1,4]:[1,2],ph=cross==='het'?'3 : 1':'1 : 1';
  const g1=`${L}${l}`,g2=cross==='het'?`${L}${l}`:`${l}${l}`;
  const html=`<p>In a pea plant, ${name} is controlled by one gene with two alleles: ${L} (${dom}, dominant) and ${l} (${rec}, recessive). A plant shows the recessive trait only if it carries two recessive alleles (${l}${l}). Each parent passes on one of its two alleles at random, with equal probability, independently of the other parent.</p><p>A breeder crosses a ${g1} plant with a ${g2} plant and grows ${N} offspring.</p>`;
  const P=(a,b)=>frac(a,b);
  const qs=[
   mcq(r,`What is the probability that an offspring is ${rec}?`,P(pr[0],pr[1]),cross==='het'?['1/2','3/4','1/3']:['1/4','3/4','0'],cross==='het'?`Both parents must pass ${l}: 1/2 × 1/2 = 1/4.`:`The ${g2} parent always passes ${l}; the other passes ${l} with probability 1/2.`),
   mcq(r,`About how many of the ${N} offspring are expected to be ${rec}?`,`${N*pr[0]/pr[1]}`,[`${N/2===N*pr[0]/pr[1]?N/4:N/2}`,`${N*3/4}`,`${N/3|0}`],`${N} × ${P(pr[0],pr[1])}.`),
   mcq(r,`What is the expected ratio of ${dom} to ${rec} offspring?`,ph,cross==='het'?['1 : 1','1 : 3','2 : 1']:['3 : 1','1 : 3','2 : 1'],cross==='het'?'3/4 dominant, 1/4 recessive.':'1/2 each.'),
   mcq(r,`What is the probability that an offspring is heterozygous (${L}${l})?`,'1/2',['1/4','3/4','1/3'],cross==='het'?`${L}${l} arises as ${L} from one parent and ${l} from the other, or vice versa: 1/4 + 1/4.`:`The ${g1} parent passes ${L} with probability 1/2; the other always passes ${l}.`),
   mcq(r,`What is the probability that two offspring, chosen at random, are both ${rec}?`,P(pr[0]*pr[0],pr[1]*pr[1]),[P(pr[0],pr[1]),P(2*pr[0],pr[1]),P(pr[0],2*pr[1])],'Offspring are independent: multiply.'),
   mcq(r,`An offspring is ${rec}. What is its genotype?`,`${l}${l}`,[`${L}${l}`,`${L}${L}`,'It cannot be determined'],`The recessive trait appears only with two ${l} alleles.`)];
  return {title:'Inheritance of a single gene',html,qs}}},
// 22 Linear model
{id:'linreg',area:'Social sciences',build(r){
  const a=pick(r,[20,30,40,50]),b=pick(r,[0.1,0.2,0.25,0.5]),rr=pick(r,[0.8,0.9]),x=pick(r,[100,120,200,240]),dx=pick(r,[40,60,100]);
  const html=`<p>A logistics firm records the cost y (€) of 50 deliveries against their distance x (km), for distances between 20 km and 300 km. A straight line fitted to the data gives:</p><p class="data">y = ${a} + ${b}·x</p><p>The <b>slope</b> is the change in y per extra unit of x; the <b>intercept</b> is the predicted y at x = 0. The correlation coefficient is r = ${rr}; r² gives the share of the variation in y that the line accounts for. Predictions far outside the observed range of x (<b>extrapolation</b>) are unreliable, and correlation alone does not establish causation.</p>`;
  const qs=[
   mcq(r,`What is the predicted cost of a ${x} km delivery?`,`${N(a+b*x)} €`,[`${N(b*x)} €`,`${N(a*b*x)} €`,`${N(a+x)} €`],`${a} + ${b}·${x} = ${N(a+b*x)}.`),
   mcq(r,'What does the slope mean here?',`Each extra kilometre adds about ${b} € to the cost`,[`Every delivery costs at least ${b} €`,`The cost doubles every ${b} km`,`${b*100}% of deliveries are long`],'Slope = change in y per unit of x.'),
   mcq(r,'What does the intercept represent?',`A fixed cost of about ${a} € that does not depend on distance`,['The cost of the longest delivery','The average distance','The correlation between cost and distance'],'Predicted y when x = 0.'),
   mcq(r,`By how much does the predicted cost differ between two deliveries ${dx} km apart?`,`${N(b*dx)} €`,[`${N(a+b*dx)} €`,`${dx} €`,`${N(a)} €`],`Only the slope matters: ${b}·${dx}.`),
   mcq(r,'What share of the variation in cost does the line account for?',`${N(rr*rr*100)}%`,[`${rr*100}%`,`${N(100-rr*100)}%`,'100%'],`r² = ${rr}² = ${N(rr*rr)}.`),
   mcq(r,'Should the line be used to predict the cost of a 2,000 km delivery?','Not reliably, because 2,000 km is far outside the observed range',['Yes, because r is high','Yes, the line holds for every distance','No, because the slope is positive'],'That would be extrapolation.')];
  return {title:'A linear cost model',html,qs}}},
// 23 Energy & efficiency
{id:'energy',area:'Engineering',build(r){
  const P=pick(r,[2,4,5,10]),t=pick(r,[3,5,8]),[e1,e2]=pick(r,[[60,75],[60,80],[64,80],[72,90],[50,80]]),c=pick(r,[0.2,0.25,0.3]);
  const E=P*t,out=E*e1/100;
  const html=`<p>An electric pump motor draws ${P} kW of electrical power and runs for ${t} hours a day. Energy = power × time, so 1 kW running for 1 hour uses 1 kWh. The <b>efficiency</b> η is the share of input energy delivered as useful mechanical energy; the rest is lost, mostly as heat.</p>`+tbl([['Electrical input power',`${P} kW`],['Daily running time',`${t} h`],['Efficiency η',`${e1}%`],['Electricity price',`${c} € per kWh`]],['Item','Value']);
  const qs=[
   mcq(r,'How much electrical energy does the motor use per day?',`${N(E)} kWh`,[`${N(P/t)} kWh`,`${N(out)} kWh`,`${N(E*1000)} kWh`],`${P} kW × ${t} h.`),
   mcq(r,'What does the electricity cost per day?',`${N(E*c)} €`,[`${N(out*c)} €`,`${N(P*c)} €`,`${N(E/c)} €`],`${N(E)} kWh × ${c} €.`),
   mcq(r,'How much useful mechanical energy is delivered per day?',`${N(out)} kWh`,[`${N(E)} kWh`,`${N(E-out)} kWh`,`${N(E*e1)} kWh`],`${e1}% of ${N(E)} kWh.`),
   mcq(r,'How much energy is lost per day?',`${N(E-out)} kWh`,[`${N(out)} kWh`,`${N(E)} kWh`,`${100-e1} kWh`],`${N(E)} − ${N(out)}.`),
   mcq(r,'What is the motor’s mechanical output power?',`${N(P*e1/100)} kW`,[`${P} kW`,`${N(P/(e1/100))} kW`,`${N(P*(1-e1/100))} kW`],`η × input power.`),
   mcq(r,`A new motor with ${e2}% efficiency delivers the same useful energy. How much electrical energy does it need per day?`,`${N(out/(e2/100))} kWh`,[`${N(E*e2/100)} kWh`,`${N(E)} kWh`,`${N(out*e2/100)} kWh`],`Useful ${N(out)} kWh ÷ ${e2/100}.`)];
  return {title:'Energy use and efficiency',html,qs}}},
// 24 Accounting ratios
{id:'acct',area:'Business administration',build(r){
  const CL=pick(r,[200,250,400,500]),cr=pick(r,[0.8,1.5,2,2.5]),CA=CL*cr,E=pick(r,[1000,1200,1600,2000]),de=pick(r,[0.5,1,1.5]),TL=E*de,R=pick(r,[2000,4000,5000]),gm=pick(r,[30,40,50]),GP=R*gm/100,roe=pick(r,[5,10,15]),NI=E*roe/100;
  const html=`<p>A manufacturing firm reports the following figures (thousand €) for the past year. Analysts use ratios to compare firms of different sizes:</p><p><b>Current ratio</b> = current assets ÷ current liabilities (ability to pay short-term debts; below 1 signals possible liquidity problems). <b>Debt-to-equity</b> = total liabilities ÷ equity. <b>Gross margin</b> = gross profit ÷ revenue. <b>Net margin</b> = net income ÷ revenue. <b>Return on equity (ROE)</b> = net income ÷ equity.</p>`+tbl([['Current assets',N(CA)],['Current liabilities',N(CL)],['Total liabilities',N(TL)],['Equity',N(E)],['Revenue',N(R)],['Gross profit',N(GP)],['Net income',N(NI)]],['Item','Thousand €']);
  const qs=[
   mcq(r,'What is the current ratio?',N(cr),[N(CL/CA),N(cr*2),N(CA-CL)],`${N(CA)} ÷ ${N(CL)}.`),
   mcq(r,'What is the debt-to-equity ratio?',N(de),[N(E/TL),N(TL/(TL+E)),N(de+1)],`${N(TL)} ÷ ${N(E)}.`),
   mcq(r,'What is the gross margin?',`${gm}%`,[`${N(NI/R*100)}%`,`${100-gm}%`,`${N(GP/E*100)}%`],`${N(GP)} ÷ ${N(R)}.`),
   mcq(r,'What is the return on equity?',`${roe}%`,[`${N(NI/R*100)}%`,`${N(NI/(TL+E)*100)}%`,`${roe*2}%`],`${N(NI)} ÷ ${N(E)}.`),
   mcq(r,'What is the net margin?',`${N(NI/R*100)}%`,[`${gm}%`,`${roe}%`,`${N(NI/E*50)}%`],`${N(NI)} ÷ ${N(R)}.`),
   mcq(r,cr<1?'What does the current ratio suggest?':'If current liabilities doubled with nothing else changing, what would the current ratio be?',cr<1?'The firm may struggle to pay its short-term obligations':N(cr/2),cr<1?['The firm is highly profitable','The firm has no debt','The firm has too much equity']:[N(cr*2),N(cr),N(cr-1)],cr<1?'Current assets do not cover current liabilities.':'Doubling the denominator halves the ratio.')];
  return {title:'Financial ratios',html,qs}}},
// 25 Data transfer
{id:'net',area:'Computational sciences',build(r){
  const MB=pick(r,[50,100,200,400,500]),bw=pick(r,[20,40,50,100]),k=pick(r,[5,10,20]),cmp=pick(r,[2,4,5]);
  const t=MB*8/bw;
  const html=`<p>A research group uploads measurement files to a server. File sizes are given in megabytes (MB) and the connection speed in megabits per second (Mbit/s). One byte has 8 bits, so 1 MB = 8 Mbit. Use decimal units: 1 GB = 1,000 MB. Ignore protocol overhead and delays; transfer time = data size ÷ speed.</p>`+tbl([['File size',`${MB} MB`],['Upload speed',`${bw} Mbit/s`]],['Item','Value']);
  const qs=[
   mcq(r,'How many megabits does one file contain?',`${MB*8} Mbit`,[`${MB} Mbit`,`${MB/8} Mbit`,`${MB*1000} Mbit`],`${MB} × 8.`),
   mcq(r,'How long does uploading one file take?',`${N(t)} s`,[`${N(MB/bw)} s`,`${N(t*8)} s`,`${N(bw/MB)} s`],`${MB*8} Mbit ÷ ${bw} Mbit/s. The trap is forgetting ×8.`),
   mcq(r,`How long does uploading ${k} files take?`,`${N(t*k)} s`,[`${N(t)} s`,`${N(MB*k/bw)} s`,`${N(t*k/8)} s`],`${k} × ${N(t)} s.`),
   mcq(r,'If the upload speed doubles, how does the time for one file change?','It halves',['It doubles','It stays the same','It falls to a quarter'],'Time ∝ 1/speed.'),
   mcq(r,`Files are compressed to 1/${cmp} of their size before upload. How long does one file take?`,`${N(t/cmp)} s`,[`${N(t*cmp)} s`,`${N(t)} s`,`${N(MB/cmp/bw)} s`],`Data shrinks ${cmp}-fold, so time does too.`),
   mcq(r,'How much data, in GB, can be uploaded in one hour?',`${N(bw*3600/8/1000)} GB`,[`${N(bw*3600/1000)} GB`,`${N(bw*60/8/1000)} GB`,`${N(bw*3600*8/1000)} GB`],`${bw} Mbit/s × 3,600 s ÷ 8 = ${N(bw*3600/8)} MB.`)];
  return {title:'Data transfer times',html,qs}}}
);
