// Inheritance of a single gene — Natural sciences
registerGA({id:'gene',area:'Natural sciences',build(r){
  const tr=pick(r,[['seed colour','yellow','green','Y'],['flower colour','purple','white','P'],['pod shape','smooth','wrinkled','S']]);
  const [name,dom,rec,L]=tr;const l=L.toLowerCase();const Nn=pick(r,[400,800,1200]);
  const crosses={het:[L+l,L+l],test:[L+l,l+l],homo:[L+L,l+l],domhet:[L+L,L+l]};
  const ck=pick(r,['het','het','test','test','homo','domhet']);const [g1,g2]=crosses[ck];
  // offspring genotype probabilities
  const pa=g=>g.split('').filter(c=>c===l).length/2; // prob parent passes l
  const q1=pa(g1),q2=pa(g2);const pRec=q1*q2,pHom=(1-q1)*(1-q2),pHet=1-pRec-pHom,pDom=1-pRec;
  const F=x=>{if(x===0)return '0';if(x===1)return '1';const d=4096;return frac(Math.round(x*d),d)};
  const ratio=pRec===0?'All '+dom:`${pDom/pRec} : 1`.replace(/^1 : 1$/,'1 : 1');
  const gtr=`${N(pHom*4)} ${L}${L} : ${N(pHet*4)} ${L}${l} : ${N(pRec*4)} ${l}${l} (out of 4)`;
  const html=`<p>In a pea plant, ${name} is controlled by one gene with two variants (<b>alleles</b>): ${L} (${dom}, dominant) and ${l} (${rec}, recessive). Each plant carries two alleles (its <b>genotype</b>); its visible trait is the <b>phenotype</b>. A dominant allele masks a recessive one, so a plant shows the recessive trait only if it carries two recessive alleles (${l}${l}). Plants with two identical alleles are <b>homozygous</b>; plants with two different alleles are <b>heterozygous</b> (carriers of ${l}).</p><p>Each parent passes on one of its two alleles at random, with equal probability, independently of the other parent and of other offspring. A 2 × 2 table (Punnett square) shows the four equally likely combinations. A breeder crosses a ${g1} plant with a ${g2} plant and grows ${Nn} offspring.</p>`;
  const {pool,add}=poolOf(r);const alt=['1/4','1/2','3/4','0','1'];
  add(`What is the probability that an offspring is ${rec}?`,F(pRec),alt.filter(x=>x!==F(pRec)),`P(${l} from each parent) = ${N(q1)} × ${N(q2)}.`);
  add(`What is the probability that an offspring is ${dom}?`,F(pDom),alt.filter(x=>x!==F(pDom)),`1 − P(${l}${l}).`);
  add(`What is the probability that an offspring is heterozygous (${L}${l})?`,F(pHet),alt.filter(x=>x!==F(pHet)),'Count the mixed boxes of the Punnett square.');
  add(`What is the probability that an offspring is homozygous dominant (${L}${L})?`,F(pHom),alt.filter(x=>x!==F(pHom)),`P(${L} from each parent).`);
  add(`About how many of the ${Nn} offspring are expected to be ${rec}?`,`${N(Nn*pRec)}`,[`${N(Nn/4)}`,`${N(Nn/2)}`,`${N(Nn*3/4)}`,'0'].filter(x=>x!==`${N(Nn*pRec)}`),`${Nn} × ${F(pRec)}.`);
  add(`About how many of the ${Nn} offspring are expected to be ${dom}?`,`${N(Nn*pDom)}`,[`${N(Nn/4)}`,`${N(Nn/2)}`,`${N(Nn*3/4)}`,`${Nn}`].filter(x=>x!==`${N(Nn*pDom)}`),`${Nn} × ${F(pDom)}.`);
  add(`About how many offspring are expected to be heterozygous?`,`${N(Nn*pHet)}`,[`${N(Nn/4)}`,`${N(Nn/2)}`,`${N(Nn*3/4)}`,`${Nn}`].filter(x=>x!==`${N(Nn*pHet)}`),`${Nn} × ${F(pHet)}.`);
  add(`What is the expected ratio of ${dom} to ${rec} offspring?`,ratio,['3 : 1','1 : 1','1 : 3','All '+dom].filter(x=>x!==ratio),'Compare phenotype probabilities.');
  add('What is the expected genotype ratio?',gtr,['1 : 2 : 1','1 : 1 : 0','0 : 4 : 0','2 : 1 : 1'].map(s=>{const p=s.split(' : ');return `${p[0]} ${L}${L} : ${p[1]} ${L}${l} : ${p[2]} ${l}${l} (out of 4)`}).filter(x=>x!==gtr),'Out of four Punnett boxes.');
  add(`What is the probability that two offspring are both ${rec}?`,F(pRec*pRec),[F(pRec),F(Math.min(1,2*pRec)),'1/2','1/8'].filter(x=>x!==F(pRec*pRec)),'Independent offspring: multiply.');
  add(`What is the probability that three offspring are all ${dom}?`,F(pDom**3),[F(pDom),F(pDom*pDom),'1/2','1/8'].filter(x=>x!==F(pDom**3)),'Multiply three times.');
  add(`What is the probability that at least one of two offspring is ${rec}?`,F(1-(1-pRec)**2),[F(pRec),F(pRec*pRec),F(2*pRec*(1-pRec))].filter(x=>x!==F(1-(1-pRec)**2)),'1 − P(neither recessive).');
  add(`What is the probability that the first offspring is ${dom} and the second ${rec}?`,F(pDom*pRec),[F(pDom),F(pRec),F(2*pDom*pRec)].filter(x=>x!==F(pDom*pRec)),'Multiply in order.');
  add(`An offspring is ${rec}. What is its genotype?`,`${l}${l}`,[`${L}${l}`,`${L}${L}`,'It cannot be determined'],`Only ${l}${l} shows the recessive trait.`);
  add(`An offspring is ${dom}. What can be said about its genotype?`,`It is ${L}${L} or ${L}${l}`,[`It is ${l}${l}`,`It must be ${L}${L}`,`It must be ${L}${l}`],'Both show the dominant trait.');
  add(`With what probability does a gamete from the ${L}${l} parent carry ${l}?`,'1/2',['1/4','3/4','1'],'Each allele passed with equal probability.');
  add('How many alleles for this gene does each gamete (egg or pollen) carry?','One',['Two','Four','None'],'Each parent passes one.');
  add('How many boxes does the Punnett square for this cross have?','4',['2','8','16'],'2 × 2.');
  add(`How many different genotypes can arise from a ${L}${l} × ${L}${l} cross?`,'3',['2','4','1'],`${L}${L}, ${L}${l}, ${l}${l}.`);
  add(`What results from crossing two ${rec} (${l}${l}) plants?`,`All offspring are ${rec}`,[`All are ${dom}`,'3 : 1','1 : 1'],`Only ${l} alleles are available.`);
  add(`What results from crossing two ${L}${L} plants?`,`All offspring are ${L}${L}`,[`All are ${l}${l}`,'1 : 2 : 1','3 : 1'],`Only ${L} alleles.`);
  add('What is an allele?','A variant of a gene',['A whole chromosome','A type of cell','An offspring plant'],'Stated in the text.');
  add('What does homozygous mean?','Carrying two identical alleles',['Carrying two different alleles','Showing the dominant trait','Having no alleles'],'Stated in the text.');
  add('What is the difference between genotype and phenotype?','Genotype is the allele combination; phenotype is the visible trait',['They mean the same','Phenotype is the allele combination','Genotype is the environment'],'Stated in the text.');
  add('What does a dominant allele do?','It masks the effect of a recessive allele',['It is always more common','It is passed on more often','It mutates the other allele'],'Stated in the text.');
  add(`What is a carrier of ${l}?`,`A heterozygous ${L}${l} plant`,[`A ${l}${l} plant`,`A ${L}${L} plant`,`Any ${rec} plant`],'It carries the recessive allele without showing it.');
  add('Why is a dominant-looking plant crossed with a recessive (aa-type) plant in a test cross?','To reveal whether it is homozygous or heterozygous',['To produce only recessive offspring','To create new alleles','To make the dominant allele recessive'],'Recessive offspring appear only if it carries the recessive allele.');
  add(`A ${dom} plant crossed with a ${l}${l} plant produces some ${rec} offspring. What was its genotype?`,`${L}${l}`,[`${L}${L}`,`${l}${l}`,'It cannot be determined'],`It must have passed ${l}.`);
  add(`Of 8 offspring from this cross, ${pRec===0?'one':'none'} turned out ${rec}, unlike the expected ratio. What is the most likely explanation?`,pRec===0?'An error in the cross, since no recessive offspring are possible here':'Chance variation in a small sample',pRec===0?['Chance variation in a small sample','The dominant allele became recessive','The ratio only applies to animals']:['The rules of inheritance were broken','The parents were mislabelled for certain','Dominant alleles become stronger over time'],pRec===0?'A homozygous dominant parent cannot pass the recessive allele: something went wrong.':'Expected ratios hold on average over many offspring.');
  add('Is the result for one offspring affected by the results of earlier offspring?','No, each offspring is independent',['Yes, ratios must balance out','Yes, after three dominant offspring a recessive one is due','Only for the first two'],'Stated in the text.');
  return {title:'Inheritance of a single gene',html,pool}}});
