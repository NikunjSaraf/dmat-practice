// Evaluating an argument — Humanities (6 scenarios + general questions)
registerGA({id:'arg',area:'Humanities',build(r){
  const x=pick(r,[18,24,30,35]);
  const V=pick(r,[
   {text:`A city council member argues: "Since the bike-lane pilot began on Main Street a year ago, traffic accidents on that street have fallen by ${x}%. Bike lanes clearly make streets safer. The city should therefore build bike lanes on all of its streets."`,
    concl:'The city should build bike lanes on all of its streets',prem:`Accidents on Main Street fell by ${x}% after the pilot began`,
    assum:'Nothing other than the bike lanes caused the fall, and Main Street is typical of other streets',weak:'A speed camera was installed on Main Street in the same month the pilot began',
    strong:'Comparable streets without new bike lanes saw no fall in accidents over the same year',flaw:'It generalises from a single case to all cases'},
   {text:`An HR manager argues: "Employees who attended our optional leadership course received performance ratings ${x}% higher on average than those who did not. The course clearly improves performance. We should therefore make it compulsory for all staff."`,
    concl:'The course should be made compulsory for all staff',prem:`Course attendees received ratings ${x}% higher on average`,
    assum:'The difference is caused by the course rather than by who chose to attend',weak:'Employees who chose the course already had higher ratings before attending',
    strong:'In a trial with random assignment, attendees later improved more than non-attendees',flaw:'It treats a correlation from a self-selected group as proof of causation'},
   {text:`A town planner argues: "Districts with more street lights have ${x}% less reported crime than districts with fewer lights. Lighting obviously deters criminals. We should double the number of street lights in every district."`,
    concl:'The town should double the street lights in every district',prem:`Districts with more lights report ${x}% less crime`,
    assum:'The lights themselves, not other differences between districts, explain the lower crime',weak:'The well-lit districts are also the wealthiest, with more private security',
    strong:'Crime fell in districts after lights were added, while similar districts without new lights saw no change',flaw:'It overlooks a third factor that could explain both'},
   {text:`A health blogger argues: "A survey found that people who drink three cups of coffee a day live longer on average than people who drink none. Coffee must extend life. Everyone should start drinking three cups a day."`,
    concl:'Everyone should drink three cups of coffee a day',prem:'Survey respondents who drink three cups a day live longer on average',
    assum:'Coffee itself, rather than other habits of coffee drinkers, causes the longer life',weak:'Many non-drinkers in the survey had stopped coffee because of existing illness',
    strong:'The difference remained after accounting for health, income and smoking',flaw:'It treats a correlation as proof of causation'},
   {text:`A shop owner argues: "We launched our new website design on 1 December, and December sales were ${x}% higher than November's. The redesign is a clear success, so we should redesign our other shops' websites too."`,
    concl:'The other shops’ websites should be redesigned too',prem:`December sales were ${x}% higher than November's`,
    assum:'The rise was caused by the redesign rather than by other differences between the months',weak:'Sales in December are higher every year because of the holiday season',
    strong:`December sales were also ${x}% higher than in December of the previous year, with no other changes`,flaw:'It ignores a seasonal explanation for the change'},
   {text:`An advertisement argues: "Olympic champion Mara Lind takes VitaBoost before every race. Champions know what works. So VitaBoost will improve your performance too."`,
    concl:'VitaBoost will improve the reader’s performance',prem:'An Olympic champion takes VitaBoost before every race',
    assum:'An athlete’s use of a product shows that the product works',weak:'Mara Lind is paid to promote VitaBoost',
    strong:'Controlled trials show that VitaBoost improves performance compared with a placebo',flaw:'It appeals to an authority whose expertise does not concern the claim'}]);
  const html=`<p>${V.text}</p><p>An argument consists of <b>premises</b> (reasons offered) and a <b>conclusion</b> (the claim they are meant to support), often signalled by words such as "therefore", "so" or "should". An <b>assumption</b> is an unstated premise the argument needs. A statement <b>weakens</b> an argument if it makes the conclusion less likely, and <b>strengthens</b> it if it makes the conclusion more likely, without simply repeating a premise. Observed associations can have other explanations, such as other changes at the same time, a third factor, or differences in who was observed. In a <b>deductive</b> argument the conclusion follows necessarily from true premises; an <b>inductive</b> argument makes the conclusion probable.</p>`;
  const {pool,add}=poolOf(r);
  const other=['People generally like new ideas','The data were collected by volunteers','Some people disagree with the proposal'];
  add('What is the main conclusion of the argument?',V.concl,[V.prem,other[0],V.weak],'The final recommendation or claim.');
  add('Which statement is a premise of the argument?',V.prem,[V.concl,V.assum,V.strong],'The evidence offered.');
  add('Which assumption does the argument rely on?',V.assum,[V.prem,other[1],V.concl],'The unstated link between evidence and conclusion.');
  add('Which statement, if true, most weakens the argument?',V.weak,[V.strong,V.prem,other[2]],'It offers another explanation or undermines the evidence.');
  add('Which statement, if true, most strengthens the argument?',V.strong,[V.weak,V.prem,other[2]],'It rules out other explanations.');
  add('Which flaw best describes the reasoning?',V.flaw,['It attacks the person instead of the argument','It changes the meaning of a key word halfway','It contradicts its own premise'],'Match the gap between evidence and conclusion.');
  add('Which of these is a reported observation rather than an inference?',V.prem,[V.concl,'The measure caused the improvement','The result would be the same everywhere'],'Only the measured result is observation.');
  add('Is the argument deductive or inductive?','Inductive: the evidence makes the conclusion at most probable',['Deductive: the conclusion follows necessarily','Neither: it has no premises','Deductive, because it uses numbers'],'Evidence-based generalisation.');
  add('Which word in an argument most often signals a conclusion?','Therefore',['Because','Since','For example'],'"Because" and "since" introduce premises.');
  add('Which word most often introduces a premise?','Because',['Therefore','Consequently','Hence'],'Premises give reasons.');
  add('What is an assumption in an argument?','An unstated premise the argument needs',['The stated conclusion','A fact proven elsewhere','An opposing argument'],'Stated in the text.');
  add('A statement strengthens an argument when it…','Makes the conclusion more likely without repeating a premise',['Repeats the main premise in new words','Attacks the arguer','Sounds positive'],'Stated in the text.');
  add('Which response would test the argument most fairly?','Compare cases with and without the measure under similar conditions',['Ask the person who made the argument','Collect more examples that agree','Repeat the claim more widely'],'A fair comparison rules out other explanations.');
  add('An argument says: "All metals conduct electricity; copper is a metal; so copper conducts electricity." What kind is it?','Deductive',['Inductive','Circular','An appeal to authority'],'The conclusion follows necessarily.');
  add('"The theory must be wrong, because its author was once fined for speeding." Which flaw is this?','Attacking the person instead of the argument',['Generalising from one case','Correlation as causation','Appeal to tradition'],'An ad hominem.');
  add('"We have always done it this way, so it must be right." Which flaw is this?','Appeal to tradition',['Appeal to authority','Ad hominem','Hasty generalisation'],'Age of a practice is not evidence.');
  add('"Our two customers who tried it loved it, so all customers will." Which flaw is this?','Hasty generalisation from a tiny sample',['Appeal to tradition','Ad hominem','Circular reasoning'],'Two cases are too few.');
  add('"This book is reliable because it says it is reliable." Which flaw is this?','Circular reasoning',['Appeal to authority','Hasty generalisation','Correlation as causation'],'The conclusion is assumed in the premise.');
  add('"Either we build the motorway or the town will die." Which flaw is this?','A false dilemma that ignores other options',['Ad hominem','Circular reasoning','Appeal to tradition'],'Only two options are offered.');
  add('Two things tend to occur together. Which explanation must be ruled out before claiming that one causes the other?','A third factor causing both',['That the data were collected recently','That the sample was large','That people agree with the claim'],'Confounders create associations.');
  add('Which change would make the evidence in the argument more convincing?','A comparison group that did not receive the measure',['A more confident tone','A longer conclusion','A famous supporter'],'Comparison isolates the effect.');
  add('What does it mean that an argument is "valid" in the logical sense?','If its premises are true, the conclusion must be true',['Its premises are true','Most people accept it','It uses statistics'],'Validity concerns structure.');
  add('A valid argument has a false premise. What follows?','Its conclusion may be false',['Its conclusion must be true','It becomes inductive','It is automatically circular'],'Validity does not guarantee true premises.');
  add('An argument is valid and all its premises are true. It is called…','Sound',['Circular','Inductive','Hasty'],'Valid + true premises.');
  add('Which statement is an opinion rather than a fact?','The proposal is the best use of public money',['The survey had 400 respondents','The pilot began a year ago','Sales were higher in December'],'A value judgement.');
  add('When evaluating evidence, why does the source of the data matter?','A source with an interest in the result may present it selectively',['Data from any source are equally reliable','Only famous sources publish facts','The source changes the numbers automatically'],'Possible bias.');
  add('An argument’s conclusion is broader than its evidence. What is the usual risk?','The conclusion may not hold beyond the cases observed',['The argument becomes deductive','The evidence becomes false','There is no risk'],'Overgeneralisation.');
  add('Which question best probes the argument’s key assumption?','What else could explain the observed result?',['How many people support the idea?','Is the arguer qualified to speak?','Was the argument written clearly?'],'Look for alternative explanations.');
  add('A statement neither strengthens nor weakens an argument when it…','Is irrelevant to the link between evidence and conclusion',['Repeats the conclusion','Supports the premise','Offers another explanation'],'Relevance decides impact.');
  add('Which of the following would count as counter-evidence to the conclusion?','Cases where the measure was introduced and nothing improved',['More cases where the measure coincided with improvement','The arguer’s confidence','A popular vote in favour'],'Evidence against the claimed effect.');
  return {title:'Evaluating an argument',html,pool}}});
