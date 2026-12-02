const $=id=>document.getElementById(id);
const troops=['보병','기병','궁병'], colors=['#b9dc8f','#87bad0','#dbaf72'];
const sides=['아군','상대'], statNames=['공격','파괴력','방어','체력'];
const leaderNames=[['아마데우스','헬가','조이','에릭','알카','용비','트리톤','찰스'],['제이벨','힐데','리틀페라','마르고','스루드','소피아','아바'],['살로','마린','예거','로사','비비안','양','위우']];
const num=(n,places=2)=>n.toLocaleString('ko-KR',{maximumFractionDigits:places});
let results=[],active=0,limit=8;
const dot=i=>'<i class="dot" style="background:'+colors[i]+'"></i>';
for (const [s,side] of sides.entries()){
 const values=s?[60,40,0]:[50,20,30];
 $('ratios').insertAdjacentHTML('beforeend','<h3>'+side+' 병종 비율</h3><div class="three">'+troops.map((t,i)=>'<label>'+dot(i)+t+'<span class="pct"><input aria-label="'+side+' '+t+' 비율" id="r'+s+i+'" type="number" min="0" step="any" value="'+values[i]+'"><b>%</b></span></label>').join('')+'</div><div class="bar" id="bar'+s+'"></div>');
 const toggle=s?'<label><input type="checkbox" id="useEnemy"> 상대 능력치 적용</label>':'<h3>아군 능력치 (%)</h3>';
 $('stats').insertAdjacentHTML('beforeend',toggle+'<div class="matrix"><span></span>'+statNames.map(n=>'<span>'+n+'</span>').join('')+troops.map((t,i)=>'<span>'+t+'</span>'+statNames.map((n,j)=>'<input aria-label="'+side+' '+t+' '+n+'" type="number" min="0" step="any" placeholder="0" id="v'+s+i+j+'">').join('')).join('')+'</div>');
}
$('leaders').innerHTML=troops.map((t,i)=>'<label>'+t+'<select id="l'+i+'"><option value="">선택 안 함</option>'+leaderNames[i].map(name=>'<option value="'+name+'">'+name+'</option>').join('')+'</select></label>').join('');
const joinerHints={'스루드':'보병·궁병 주는 피해 +15%, 받는 피해 감소 15%','페트라':'병종별 50% 확률 발동 (3병종 87.5% · 2병종 75% · 1병종 50%)'};
const joinerOptions=[...joinerGroups,...Object.keys(heroes).filter(name=>!groupByHero.has(name)).map(name=>({label:name,members:[name]}))];
$('heroes').innerHTML=joinerOptions.map(({label,members},i)=>
 '<label class="group" id="jgroup'+i+'"><span><b>'+label+'</b>'+(members.length>1?'<small id="jmem'+i+'">'+members.join(' · ')+'</small>':joinerHints[label]?'<small>'+joinerHints[label]+'</small>':'')+'</span><select id="cap'+i+'" aria-label="'+label+' 최대 인원">'+[0,1,2,3,4].map(n=>'<option value="'+n+'" '+(n===4?'selected':'')+'>'+(n?'최대 '+n+'명':'제외')+'</option>').join('')+'</select></label>'
).join('');

function applyGenerationFilter(){
 const maxGen=Number($('genSelect')?.value||7);
 joinerOptions.forEach(({members},i)=>{
  const activeMembers=members.filter(m=>(heroGen[m]||1)<=maxGen);
  const row=$('jgroup'+i);
  const sel=$('cap'+i);
  if(!activeMembers.length){
   row.hidden=true;
   sel.value='0';
  }else{
   if(row.hidden) sel.value='4';
   row.hidden=false;
   const memEl=$('jmem'+i);
   if(memEl) memEl.textContent=activeMembers.join(' · ');
  }
 });
 troops.forEach((_,i)=>{
  const sel=$('l'+i);
  [...sel.options].forEach(opt=>{
   if(!opt.value)return;
   const hidden=(heroGen[opt.value]||1)>maxGen;
   opt.hidden=hidden;
   if(hidden && sel.value===opt.value) sel.value='';
  });
 });
}
$('genSelect')?.addEventListener('change',()=>{
 applyGenerationFilter();
 editSettings();
});

const skillLevels={};
function syncLeaderControls(){
 const names=troops.map((_,i)=>$('l'+i).value).filter(Boolean);
 const key=names.join('|');
 if($('leaderSkills').dataset.leaders===key)return;
 $('leaderSkills').dataset.leaders=key;
 $('leaderSkills').innerHTML=names.map(name=>{
  const levels=skillLevels[name]??=[5,5,5];
  return '<fieldset><legend>'+name+' · 원정 스킬</legend>'+leaderNotes[name].map((label,i)=>
   '<label class="skillrow"><span>'+label+'</span><select data-name="'+name+'" data-skill="'+i+'">'+[0,1,2,3,4,5].map(level=>'<option value="'+level+'" '+(level===levels[i]?'selected':'')+'>'+(level?'Lv. '+level:'미적용')+'</option>').join('')+'</select></label>'
  ).join('')+'</fieldset>';
 }).join('');
}
function readSettings(event){
 const control=event?.target;
 if(control?.dataset.skill!==undefined)skillLevels[control.dataset.name][control.dataset.skill]=Number(control.value);
 syncLeaderControls();
 const maxGen=Number($('genSelect')?.value||7);
 const leaders=troops.map((_,i)=>$('l'+i).value).filter(Boolean);
 const chosen=joinerOptions.map(({members},i)=>{
  const activeMembers=members.filter(m=>(heroGen[m]||1)<=maxGen);
  return {name:activeMembers[0]||members[0],capacity:activeMembers.length?Number($('cap'+i).value):0};
 }).filter(option=>option.capacity>0);
 const capacity=chosen.reduce((count,option)=>count+option.capacity,0);
 $('picked').textContent='조합당 4명';
 const ratios=sides.map((_,s)=>{
  const values=troops.map((_,i)=>Math.max(0,Number($('r'+s+i).value)));
  const sum=values.reduce((a,b)=>a+b,0), portions=values.map(v=>sum?v/sum:0);
  $('bar'+s).innerHTML=portions.map((v,i)=>'<i style="width:'+v*100+'%;background:'+colors[i]+'"></i>').join('');
  return portions;
 });
 const powers=sides.map((_,s)=>troops.map((_,i)=>statNames.reduce((power,_,j)=>{
  const input=$('v'+s+i+j);
  input.disabled=Boolean(s&&!$('useEnemy').checked);
  const val=Number(input.value);
  return power*(input.disabled||input.value===''||val<=0?1:1+val/100);
 },1)));
 const msg=capacity<4?'최대 인원의 합이 4명 이상이 되도록 설정해 주세요.':ratios.some(side=>!side.some(Boolean))?'양측에 병종 비율을 하나 이상 입력해 주세요.':document.querySelector('#settings input:invalid:not(.draftStat)')?'숫자의 입력 범위를 확인해 주세요. 피해 비중과 유지 비율은 0~100%입니다.':'';
 const shares=Object.fromEntries(['normal','skill','terror'].map(key=>[key,Number($(key).value)/100]));
 return {chosen,leaders,msg,config:{levels:skillLevels,shares,ally:ratios[0],enemy:ratios[1],allyPower:powers[0],enemyPower:powers[1]}};
}
function editSettings(event){
 if(event?.target.closest('#importer'))return;
 readSettings(event);
 $('results').hidden=true;
 results=[];
 $('feedback').textContent='';
}
function calculate(event){
 event.preventDefault();
 const {chosen,leaders,msg,config}=readSettings();
 $('feedback').textContent=msg;
 if(msg){$('results').hidden=true;return}
 const ranked=rankTeams(chosen,leaders,config);
 results=ranked.filter(r=>Number.isFinite(r.score));
 const skipped=ranked.length-results.length;
 if(skipped)$('feedback').textContent='입력값으로 점수를 계산할 수 없는 '+skipped+'개 조합을 제외했어요.';
 if(!results.length){$('results').hidden=true;return}
 active=0;
 limit=8;
 $('results').hidden=false;
 render();
 if(innerWidth<=800)$('best').scrollIntoView({block:'start'});
}
function render(){
 const result=results[active];
 const rank=i=>results.findIndex(r=>Math.abs(r.score-results[i].score)<1e-9)+1;
 $('best').innerHTML='<h2>'+rank(active)+'위 조합</h2><div class="small">총점</div><strong>'+num(result.score,5)+'</strong><div class="team">'+groupTeam(result.team)+'</div><div class="metrics">'+[['공격 효과',result.attack],['방어 효과',result.defense],['종합 효과',result.multiplier]].map(([n,v])=>'<div><small>'+n+'</small><b>×'+num(v,6)+'</b></div>').join('')+'</div><h3>조이너 효과</h3>'+Object.entries(result.effects).map(([c,v])=>'<div class="row"><span>'+effectNames[c]+'</span><b class="num">'+v+'%</b></div>').join('')+'<details><summary>병종별 점수 보기</summary>'+result.matchups.map((row,i)=>'<h3>'+dot(i)+troops[i]+' · '+num(row.reduce((a,b)=>a+b,0),4)+'</h3>'+row.map((v,j)=>'<div class="row small"><span>상대 '+troops[j]+'</span><span>'+num(v,4)+'</span></div>').join('')).join('')+'</details><details><summary>점수 계산 방식</summary><p>집결장과 조이너의 같은 코드 효과를 더한 뒤, 서로 다른 코드의 배율을 곱합니다. 양측의 공격·파괴력·방어·체력의 곱을 비교하고 양측 병종 비율로 가중합합니다. 집결장의 원정 스킬은 각 아군·상대 병종 조합에 따로 적용합니다. 적 피해 감소는 상대 피해를 해당 코드 배율로 나눕니다. 파드 4명의 방어 효과는 ×1.80이며, 적 피해는 55.6%가 남습니다. 페트라는 아군 편성 병종 수(k)에 따라 턴당 1-(0.5^k) 확률(3병종 87.5%, 2병종 75%, 1병종 50%)로 계산합니다. 일반 피해 증가 효과는 코드 102로 가정하고, 추가타와 회피는 별도 평균값으로 근사합니다. 공격 배율은 기본 점수 가중평균이며 방어 배율은 종합 배율을 공격 배율로 나눈 값입니다. <a href="https://kingshotsim.com/skillmod" style="color:inherit">SkillMod 계산 근거</a></p></details>';
 $('ranks').innerHTML='<div class="small">'+num(results.length)+'개 조합 · 총점 순</div>'+results.slice(0,limit).map((r,i)=>'<button class="rank" data-index="'+i+'" aria-pressed="'+(i===active)+'"><small>#'+rank(i)+'</small><span>'+groupTeam(r.team)+'</span><b class="num">'+num(r.score,4)+'</b></button>').join('')+(limit<results.length?'<button class="more">더 보기</button>':'');
}
$('settings').addEventListener('input',editSettings);
$('settings').addEventListener('submit',calculate);
$('ranks').addEventListener('click',event=>{
 const btn=event.target.closest('button');if(!btn)return;
 if(btn.classList.contains('more')) limit+=20;else active=Number(btn.dataset.index);
 render();
 if(!btn.classList.contains('more')&&innerWidth<=800)$('best').scrollIntoView({block:'start'});
});
applyGenerationFilter();
editSettings();
