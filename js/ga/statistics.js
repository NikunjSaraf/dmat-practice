// Descriptive statistics — Social sciences
registerGA({id:'stat',area:'Social sciences',build(r){
  let xs;for(;;){xs=Array.from({length:7},()=>ri(r,2,20));const sum=xs.reduce((a,b)=>a+b,0);const cnt={};xs.forEach(x=>cnt[x]=(cnt[x]||0)+1);const reps=Object.values(cnt).filter(c=>c>1);if(sum%7===0&&reps.length===1&&reps[0]===2)break}
  const s=xs.slice().sort((a,b)=>a-b),sum=xs.reduce((a,b)=>a+b,0),mean=sum/7,med=s[3],rng=s[6]-s[0];
  const cnt={};xs.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mode=Number(Object.keys(cnt).find(k=>cnt[k]===2));
  const above=xs.filter(x=>x>mean).length;
  const html=`<p>A survey team recorded the weekly study hours of seven students:</p><p class="data">${xs.join(', ')}</p><p>The <b>mean</b> is the sum divided by the number of values. The <b>median</b> is the middle value of the sorted data (for an even number of values, the average of the two middle values). The <b>mode</b> is the most frequent value. The <b>range</b> is maximum minus minimum. The <b>standard deviation</b> (SD) measures spread around the mean, in the same unit as the data; the variance is SD². Adding the same constant to every value shifts mean and median but leaves the spread unchanged; multiplying every value by a constant multiplies mean, median, range and SD by it. The median is less sensitive to extreme values than the mean; when the mean is clearly above the median, the data are skewed to the right.</p>`;
  const {pool,add}=poolOf(r);
  add('What is the mean number of hours?',`${mean}`,[`${med}`,`${mean+1}`,`${N((s[0]+s[6])/2)}`],`${sum}/7.`);
  add('What is the median?',`${med}`,[`${xs[3]}`,`${mean}`,`${s[2]}`],`Sorted: ${s.join(', ')}.`);
  add('What is the mode?',`${mode}`,[`${med}`,`${mean}`,`${s[6]}`],`${mode} appears twice.`);
  add('What is the range?',`${rng}`,[`${s[6]}`,`${rng+1}`,`${s[5]-s[1]}`],`${s[6]} − ${s[0]}.`);
  add('What is the total of all values?',`${sum}`,[`${sum-s[6]}`,`${mean*6}`,`${sum+7}`],'Sum of the seven values.');
  add('What is the largest value?',`${s[6]}`,[`${s[5]}`,`${xs[6]}`,`${rng}`],'Maximum.');
  add('What is the smallest value?',`${s[0]}`,[`${s[1]}`,`${xs[0]}`,`${rng}`],'Minimum.');
  add('How many values lie above the mean?',`${above}`,[`${7-above}`,'3','4'].filter(x=>x!==`${above}`),`Values greater than ${mean}.`);
  add('How far is the largest value above the mean?',`${s[6]-mean}`,[`${s[6]-med}`,`${rng}`,`${s[6]}`],`${s[6]} − ${mean}.`);
  add('Which position does the median take in the sorted list of 7 values?','The 4th',['The 3rd','The 3.5th','The 7th'],'Three values on each side.');
  add('Every student studies 2 more hours. What is the new mean?',`${mean+2}`,[`${mean}`,`${mean*2}`,`${mean+14}`],'Mean shifts by the constant.');
  add('Every student studies 2 more hours. What is the new median?',`${med+2}`,[`${med}`,`${med*2}`,`${mean+2}`],'Median shifts by the constant.');
  add('Every student studies 2 more hours. What happens to the standard deviation?','It stays the same',['It increases by 2','It doubles','It decreases'],'Spread is unchanged.');
  add('All hours are doubled. What happens to the mean?','It doubles',['It stays the same','It increases by 2','It halves'],'Multiply by 2.');
  add('All hours are doubled. What is the new range?',`${2*rng}`,[`${rng}`,`${rng+2}`,`${rng*4}`],'Range doubles.');
  add('All hours are halved. What happens to the standard deviation?','It halves',['It stays the same','It doubles','It falls by 0.5'],'SD scales with the data.');
  add(`The largest value (${s[6]}) is replaced by ${s[6]+40}. Which measure stays the same?`,'The median',['The mean','The range','The standard deviation'],'The middle value is unaffected.');
  add('Which measure is most affected by a single extreme value?','The mean',['The median','The mode','They are equally affected'],'The mean uses every value’s size.');
  add('One student’s hours increase by 7. What is the new mean?',`${mean+1}`,[`${mean+7}`,`${mean}`,`${N(mean+7/6)}`],'Sum rises by 7; 7/7 = 1.');
  add(`An eighth student with exactly ${mean} hours joins. What happens to the mean?`,'It stays the same',['It rises','It falls','It doubles'],'Adding the mean leaves the mean unchanged.');
  add('The largest value is removed. What is the median of the remaining six values?',`${N((s[2]+s[3])/2)}`,[`${s[3]}`,`${s[2]}`,`${N((s[3]+s[4])/2)}`],`Average of ${s[2]} and ${s[3]}.`);
  add('A value of 0 is added as an eighth value. What is the new median?',`${N((s[2]+s[3])/2)}`,[`${med}`,`${N((s[3]+s[4])/2)}`,`${s[2]}`],'The middle shifts down: average of the 4th and 5th of eight.');
  add('What do the deviations of all values from the mean add up to?','0',[`${rng}`,`${sum}`,'It depends on the data'],'Positive and negative deviations cancel.');
  add('When is the standard deviation zero?','When all values are equal',['When the mean is zero','When there are seven values','Never'],'No spread.');
  add('If the standard deviation is 3 hours, what is the variance?','9 hours²',['3 hours²','6 hours²','1.73 hours²'],'Variance = SD².');
  add('In what unit is the standard deviation of study time measured?','Hours',['Hours squared','Students','It has no unit'],'Same unit as the data.');
  add('The mean of a dataset is clearly larger than its median. What does this suggest?','The data are skewed to the right by some high values',['The data are symmetric','There are no outliers','The mode equals the mean'],'High values pull the mean up.');
  add('Changing a value in the middle of the sorted list (without passing the ends) affects…','The mean but not the range',['The range but not the mean','Neither','Only the mode'],'Range depends only on the extremes.');
  add('Group A has 4 students averaging 10 hours; group B has 6 students averaging 15 hours. What is the overall mean?','13 hours',['12.5 hours','12 hours','14 hours'],'(4·10 + 6·15)/10 = 130/10.');
  const am=xs.filter(x=>x>med).length;add('How many of the seven values lie strictly above the median?',`${am}`,['4','2','3','1'].filter(x=>x!==`${am}`),`Values greater than ${med} in the sorted list ${s.join(', ')}.`);
  return {title:'Descriptive statistics',html,pool}}});
