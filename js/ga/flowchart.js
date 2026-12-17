// Flowchart algorithm — Computational sciences
registerGA({id:'flow',area:'Computational sciences',build(r){
  const x0=pick(r,[6,7,9,10,12,3]);const seq=[x0];let x=x0;while(x!==1){x=x%2===0?x/2:3*x+1;seq.push(x)}
  const steps=seq.length-1,mx=Math.max(...seq),evens=seq.slice(0,-1).filter(v=>v%2===0).length;
  let y=x0,alt=0;while(y!==1){y=y%2===0?y/2:y-1;alt++}
  const html=`<p>Flowcharts describe algorithms with standard symbols: <b>ovals</b> mark start and end, <b>rectangles</b> contain actions, <b>diamonds</b> contain yes/no questions, and <b>arrows</b> show the order of steps. A diamond with two exits creates a branch; an arrow leading back to an earlier step forms a loop. Steps that follow one another without branching form a sequence. A correct algorithm must eventually reach its end (terminate).</p><p>A team draws this algorithm: Start → set x = ${x0} and count = 0 → diamond "Is x = 1?" — if yes, go to End. If no → diamond "Is x even?" — if yes, x = x/2; if no, x = 3x + 1. Then count = count + 1, and an arrow leads back to "Is x = 1?".</p>`;
  const {pool,add}=poolOf(r);
  add('Which symbol contains a yes/no question?','Diamond',['Oval','Rectangle','Arrow'],'Stated in the text.');
  add('Which symbol marks the start and the end?','Oval',['Diamond','Rectangle','Arrow'],'Stated in the text.');
  add('Which symbol contains an action such as "x = x/2"?','Rectangle',['Oval','Diamond','Arrow'],'Stated in the text.');
  add('How is the loop represented in the flowchart?','By an arrow leading back to an earlier step',['By a second oval','By a rectangle containing "repeat"','By a diamond without exits'],'Stated in the text.');
  add('How many diamonds does this flowchart contain?','2',['1','3','4'],'"Is x = 1?" and "Is x even?".');
  add('What does a diamond with two exits create?','A branch',['A loop end','A sequence','The start'],'Stated in the text.');
  add('Several steps that follow each other without branching are called…','A sequence',['A loop','A branch','A decision'],'Stated in the text.');
  add('Which question is checked first in each pass?','Is x = 1?',['Is x even?','Is count = 0?','Is x odd?'],'The arrow returns to it.');
  add('What role does the variable count play?','A counter of passes through the loop',['The value being halved','The stopping condition','The input number'],'It increases by 1 each pass.');
  add('Which step initialises the counter?','Set count = 0',['count = count + 1','Is x = 1?','x = x/2'],'Before the loop starts.');
  add('What happens to x when it is odd (and not 1)?','x becomes 3x + 1',['x is halved','x stays the same','The algorithm ends'],'Stated in the text.');
  add('What is the value of x after the first pass through the loop?',`${seq[1]}`,[`${x0%2?x0/2:3*x0+1}`,`${x0}`,`${x0+1}`],`${x0} is ${x0%2?'odd → 3x + 1':'even → x/2'}.`);
  add('What is the value of x after two passes?',`${seq[2]}`,[`${seq[1]}`,`${seq[3]}`,`${seq[2]*2}`],`${seq.slice(0,3).join(' → ')}.`);
  add('What is the value of x after three passes?',`${seq[3]}`,[`${seq[2]}`,`${seq[4]??1}`,`${seq[3]*2}`],`${seq.slice(0,4).join(' → ')}.`);
  add('What is the value of x after five passes?',`${seq[5]}`,[`${seq[4]}`,`${seq[6]??1}`,`${seq[5]+1}`],`${seq.slice(0,6).join(' → ')}.`);
  add('What is the value of count after two passes?','2',['1','3','0'],'One increment per pass.');
  add('What is the value of count when the algorithm ends?',`${steps}`,[`${steps+1}`,`${steps-1}`,`${seq.length+2}`],`${seq.join(' → ')}.`);
  add('What is the largest value x takes?',`${mx}`,[`${x0}`,`${mx/2}`,`${mx+4}`],`${seq.join(' → ')}.`);
  add('How many different values does x take, including the start and 1?',`${seq.length}`,[`${steps}`,`${seq.length+1}`,`${mx}`],`${seq.join(' → ')}.`);
  add('What is the sum of the first three values of x (start, after pass 1, after pass 2)?',`${seq[0]+seq[1]+seq[2]}`,[`${seq[0]+seq[1]}`,`${seq[1]+seq[2]+seq[3]}`,`${3*seq[0]}`],`${seq[0]} + ${seq[1]} + ${seq[2]}.`);
  add('In how many passes is the answer to "Is x even?" yes?',`${evens}`,[`${steps-evens}`,`${steps}`,`${evens+1}`],`Even values before reaching 1: ${seq.slice(0,-1).filter(v=>v%2===0).join(', ')}.`);
  add('In how many passes is x odd?',`${steps-evens}`,[`${evens}`,`${steps}`,'0'],`Odd values before reaching 1: ${seq.slice(0,-1).filter(v=>v%2!==0).join(', ')||'none'}.`);
  add('What is the value of x in the pass just before the algorithm ends?','2',['1','4','3'],'Only 2 halves to 1.');
  add('If the start value were x = 1, what would count be at the end?','0',['1','3','The loop would never end'],'"Is x = 1?" is answered yes immediately.');
  add('If the start value were x = 16, what would count be at the end?','4',['16','5','8'],'16 → 8 → 4 → 2 → 1.');
  add('If the start value were x = 8, what would count be at the end?','3',['8','4','2'],'8 → 4 → 2 → 1.');
  add(`If odd values became x = x − 1 instead of 3x + 1, how many passes would x = ${x0} need?`,`${alt}`,[`${steps}`,`${alt+1}`,`${alt-1}`],'Trace the changed rule.');
  add('If the step "count = count + 1" were removed, what would count be at the end?','0',[`${steps}`,'1','It cannot be determined'],'It would never change from its initial value.');
  add('After "Is x = 1?" is answered yes, which symbol follows?','The End oval',['The "Is x even?" diamond','A rectangle with x = x/2','The start oval'],'Stated in the algorithm.');
  add('What property must every correct algorithm have?','It must terminate',['It must contain a loop','It must use two diamonds','It must start at 1'],'Stated in the text.');
  return {title:'Flowchart algorithm',html,pool}}});
