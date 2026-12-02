(function(){
 'use strict';
 const B=RallyBeta,byId=id=>document.getElementById(id);
 const words=window.betaLabels={
  '받는 피해 감소 20%':'Damage taken down 20%','베타에서는 편성한 병종의 양쪽 스탯을 모두 입력하세요. 버프가 없으면 0을 입력하세요.':'In beta, enter all report stats for participating troop types on both sides. Use 0 for no bonus.','스탯 비교':'Stat comparison','전투 시뮬레이션 β':'Battle simulation β',
  '실험 모델 · 실제 전투 승률 보장 아님':'Experimental model · not a validated in-game win probability',
  '병력과 보고서 스탯은 두 탭에서 공유합니다. 상대 영웅·병력까지 입력하고 조이너 조합을 비교하세요.':'Both tabs share troop ratios and report stats. Enter both armies and opponent heroes to compare joiner lineups.',
  '전투 조건':'Battle setup','아군 총병력':'Allied total troops','상대 총병력':'Opponent total troops',
  '병종별 티어':'Tier by troop type','기본값은 T10입니다. 서로 다른 티어를 선택할 수 있습니다. TG6 이상·혼합 티어·TG 특수 스킬은 아직 재현하지 않습니다.':'Defaults to T10; tiers may differ by troop type. TG6+, mixed tiers within a type, and TG special skills are not modeled.',
  '기본 능력치 직접 조정':'Edit base troop stats','기본 공격':'Base attack','기본 체력':'Base health',
  '커뮤니티 추정값입니다. 직접 변경하면 해당 입력값을 사용합니다. 보고서 백분율과 별개입니다.':'These are community estimates. Edited values override the preset; they are separate from report percentages.',
  '상대 집결장 영웅':'Opponent captain heroes','상대 조이너 4명':'Opponent joiners (up to 4)',
  '미선택 영웅·조이너는 스킬 없음으로 계산합니다. 조이너는 기존 계산기처럼 스킬 5레벨 기준입니다.':'Unselected heroes/joiners contribute no skills. Joiners use level 5, as in the existing calculator.',
  '비교 방식':'Search mode','빠른 탐색 · 전체 30회 후 상위 12개 재검증':'Fast · screen all 30 times, validate the top 12',
  '전체 조합 정밀 비교':'Full · validate every lineup','조합별 반복 횟수':'Trials per finalist','실행 조건':'Run settings',
  '빠른 탐색은 유망한 조합을 놓칠 수 있습니다. 상위 12개는 별도의 무작위 표본으로 다시 비교합니다.':'Fast search may miss a strong lineup. The top 12 are compared again using a fresh random sample.',
  '세부 모델 설정':'Model settings','기병 후열 공격 확률 (%)':'Cavalry bypass chance (%)','궁병 추가 공격 확률 (%)':'Archer extra-hit chance (%)',
  '상성 추가 피해 (%)':'Counter damage bonus (%)','최대 턴':'Round limit','무작위 시드':'Random seed','새 시드':'New seed',
  '페트라 중복 처리':'Duplicate Petra model','최신 계산기와 동일 · 각 조이너 독립':'Match current calculator · independent copies',
  '중복은 한 명으로 처리':'Shared proc · duplicate copies count once',
  '상대 스킬 피해 비중 (%)':'Opponent skill-damage share (%)','상대 일반 피해 비중 (%)':'Opponent normal-damage share (%)','상대 공포 유지 비율 (%)':'Opponent Terror uptime (%)',
  '모델의 가정과 한계':'Assumptions and limits',
  '턴 시작 병력으로 양쪽 피해를 계산한 뒤 동시에 차감합니다. 앞줄 우선, 후열 공격, 확률 스킬과 일부 지속·주기 효과를 반영합니다.':'Both armies deal damage from the round-start state, then losses apply simultaneously. Includes frontline targeting, bypass, chance skills, and selected timed/periodic effects.',
  '기존 스킬 수치와 코드 분류를 사용합니다. 발동 정보가 없는 효과·공포·일반/스킬 피해 비중은 평균으로 근사합니다. 일부 주기와 지속시간은 기존 설명에서 재구성한 가정입니다.':'Uses the existing skill values and effect-code mapping. Effects without trigger data, Terror and normal/skill shares use averages. Some timing rules are reconstructed assumptions.',
  '보고서에 포함된 장비 스탯은 그대로 반영합니다. 별도 장비 전투 스킬, TG 특수 발동, 지원군 추가, 사망/중상 분류는 미구현입니다.':'Gear stats already in the report are included. Separate widget combat skills, TG procs, reinforcements and dead/wounded classification are not implemented.',
  '승률 구간은 반복 횟수에 따른 표본 오차만 나타냅니다. 모델 오류는 포함하지 않습니다. 최대 턴에 도달한 전투는 미결로 따로 집계합니다.':'Intervals describe sampling uncertainty only, not model error. Battles reaching the round limit are reported separately as unresolved.',
  '공식 전투 규칙':'Official combat rules','피해 모델 참고':'Damage model reference','병력 기본값 참고':'Base-stat reference',
  '예시 채우기':'Load example','상대를 아군과 동일하게':'Copy allies to opponent','시뮬레이션 시작':'Run simulation','시뮬레이션 중지':'Stop simulation',
  '후보 조합':'Candidate lineups','예상 전투 횟수':'Planned battles','전체 조합 예비 탐색':'Screening all lineups','후보 조합 정밀 비교':'Validating lineups',
  '베타 비교 결과':'Beta results','비교한 후보 중 최고 승률':'Highest estimated win rate among tested finalists',
  '추정 승률':'Estimated win rate','표본 오차 구간 (95%)':'Sampling interval (95%)','평균 아군 잔존':'Mean allied survivors',
  '평균 상대 잔존':'Mean opponent survivors','평균 턴':'Mean rounds','승 / 패 / 무승부 / 미결':'Win / loss / draw / unresolved',
  '순위':'Rank','조이너 조합':'Joiner lineup','승률':'Win rate','잔존 병력':'Survivors','미결':'Unresolved',
  '표본 차이가 작습니다. 더 많이 반복해 비교하세요.':'The leading estimates are close. Run more trials to compare them.',
  '무승부·미결도 전체 반복 횟수에 포함하며 승리로 세지 않습니다. 같은 승률이면 평균 아군 잔존, 상대 잔존 순서로 비교합니다.':'Draws and unresolved battles remain in the denominator and do not count as wins. Ties use allied survivors, then opponent survivors.',
  '모든 조합을 같은 횟수로 비교했습니다.':'All lineups were tested with the same trial count.',
  '예비 탐색 후 선택된 후보만 정밀 비교한 결과입니다. 전체 최적 조합을 보장하지 않습니다.':'Only shortlisted finalists were validated. This does not guarantee a global optimum.',
  '검증 표본의 첫 전투':'First battle in the validation sample','평균 전투가 아닌 한 번의 예시입니다.':'This is one sample battle, not the average battle.',
  '턴':'Round','승리':'Win','패배':'Loss','무승부':'Draw','아군 잔존':'Allied survivors','상대 잔존':'Opponent survivors',
  '결과 CSV 저장':'Download results CSV','더 많은 결과':'More results','입력이 바뀌어 결과를 초기화했어요.':'Inputs changed; results were cleared.',
  '중지했어요. 입력값을 확인한 뒤 다시 실행할 수 있어요.':'Stopped. Review the inputs and run again.',
  '진행 중에는 완료된 전체 결과가 표시되지 않습니다.':'Results appear after the entire comparison completes.',
  '양측의 편성 병종에 보고서 스탯 4개를 모두 입력하세요. 버프가 없으면 0을 입력하세요.':'Enter all four report stats for every participating troop type on both sides. Use 0 for no bonus.',
  '상대 능력치 적용을 켜고 상대 보고서 스탯을 입력하세요.':'Enable opponent stats and enter the opponent report values.',
  '숫자의 입력 범위를 확인해 주세요.':'Check the numeric input ranges.',
  '계산 중 오류가 발생했어요. 입력값을 확인하고 다시 실행하세요.':'The simulation failed. Check the inputs and try again.',
  '현재 조건으로 만들 수 있는 4인 조합이 없습니다.':'No four-joiner lineup can be formed with these limits.',
  'T11 기본값은 특히 검증이 필요합니다. TG 특수 스킬 없이 기본 능력치만 비교합니다.':'T11 base values need particular validation. Only base stats are compared; TG special skills are excluded.',
  '일부 전투가 최대 턴에 도달했습니다. 최대 턴을 높여 재실행하세요.':'Some battles reached the round limit. Increase the limit and rerun.',
  '브라우저에서 계산 중':'Calculating in your browser','조합':'lineups','회':'trials',
  '상대 조이너 슬롯':'Opponent joiner slot','상대 스킬':'Opponent skill','병력 구성표':'Troop count breakdown',
  '현재 입력값으로 비교':'Compare current inputs','베타 입력 안내':'Beta input guide'
 };
 const opt=(value,label,selected=false)=>'<option value="'+value+'"'+(selected?' selected':'')+'>'+label+'</option>';
 const field=(label,id,value,min,max,step='1')=>'<label>'+label+'<input id="'+id+'" type="number" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></label>';
 const modes=document.createElement('div');modes.className='mode-tabs';modes.setAttribute('role','tablist');modes.setAttribute('aria-label','계산 모드');
 modes.innerHTML='<button id="modeScore" type="button" role="tab" aria-selected="true" aria-controls="settings">스탯 비교</button><button id="modeBeta" type="button" role="tab" aria-selected="false" aria-controls="betaSetup">전투 시뮬레이션 β</button>';
 document.querySelector('.layout').before(modes);
 const article=document.createElement('article');article.id='betaSetup';article.hidden=true;
 article.innerHTML=`<div class="beta-tag">BETA 0.1</div><h2>전투 조건</h2>
 <p class="beta-notice">실험 모델 · 실제 전투 승률 보장 아님</p><p>병력과 보고서 스탯은 두 탭에서 공유합니다. 상대 영웅·병력까지 입력하고 조이너 조합을 비교하세요.</p>
 <div class="beta-actions"><button type="button" id="betaExample">예시 채우기</button><button type="button" id="betaCopy">상대를 아군과 동일하게</button></div>
 <div class="beta-grid">${field('아군 총병력','betaCount0',1000000,1,10000000)}${field('상대 총병력','betaCount1',1000000,1,10000000)}</div>
 <div id="betaCounts" class="small"></div><h3>병종별 티어</h3><p class="small">기본값은 T10입니다. 서로 다른 티어를 선택할 수 있습니다. TG6 이상·혼합 티어·TG 특수 스킬은 아직 재현하지 않습니다.</p>
 ${sides.map((s,k)=>'<h3>'+s+'</h3><div class="three">'+troops.map((t,i)=>'<label>'+t+'<select id="betaTier'+k+i+'">'+Object.keys(B.BASES).map(tier=>opt(tier,tier,tier==='T10')).join('')+'</select></label>').join('')+'</div>').join('')}
 <p id="betaTierWarning" hidden>T11 기본값은 특히 검증이 필요합니다. TG 특수 스킬 없이 기본 능력치만 비교합니다.</p>
 <details><summary>기본 능력치 직접 조정</summary><p class="small">커뮤니티 추정값입니다. 직접 변경하면 해당 입력값을 사용합니다. 보고서 백분율과 별개입니다.</p>
 ${sides.map((s,k)=>'<h3>'+s+'</h3>'+troops.map((t,i)=>'<h3>'+t+'</h3><div class="beta-grid">'+field('기본 공격','betaBase'+k+i+'0',B.BASES.T10[i][0],.01,1e6,'any')+field('기본 체력','betaBase'+k+i+'1',B.BASES.T10[i][1],.01,1e6,'any')+'</div>').join('')).join('')}</details>
 <h3>상대 집결장 영웅</h3><div class="three">${troops.map((t,i)=>'<label>'+t+'<select id="betaLeader'+i+'">'+opt('','선택 안 함')+leaderNames[i].map(n=>opt(n,n)).join('')+'</select></label>').join('')}</div>
 <div id="betaEnemySkills"></div><h3>상대 조이너 4명</h3><div class="beta-grid">${[0,1,2,3].map(i=>'<label>상대 조이너 슬롯 '+(i+1)+'<select id="betaJoiner'+i+'">'+opt('','선택 안 함')+Object.keys(heroes).map(n=>opt(n,n)).join('')+'</select></label>').join('')}</div>
 <p class="small">미선택 영웅·조이너는 스킬 없음으로 계산합니다. 조이너는 기존 계산기처럼 스킬 5레벨 기준입니다.</p>
 <h3>실행 조건</h3><label>비교 방식<select id="betaSearch">${opt('fast','빠른 탐색 · 전체 30회 후 상위 12개 재검증')}${opt('all','전체 조합 정밀 비교')}</select></label>
 <div class="beta-grid"><label>조합별 반복 횟수<select id="betaRuns">${[200,1000,3000].map(n=>opt(n,n.toLocaleString(),n===1000)).join('')}</select></label>${field('무작위 시드','betaSeed',20261202,0,4294967295)}</div>
 <button type="button" class="beta-secondary" id="betaSeedNew">새 시드</button><p class="small">빠른 탐색은 유망한 조합을 놓칠 수 있습니다. 상위 12개는 별도의 무작위 표본으로 다시 비교합니다.</p><p id="betaWorkload" class="small"></p>
 <details><summary>세부 모델 설정</summary><div class="beta-grid">${field('기병 후열 공격 확률 (%)','betaBypass',20,0,100,'any')}${field('궁병 추가 공격 확률 (%)','betaVolley',10,0,100,'any')}${field('상성 추가 피해 (%)','betaCounter',10,0,100,'any')}${field('최대 턴','betaMaxRounds',500,10,2000)}</div>
 <label>페트라 중복 처리<select id="betaPetra">${opt('independent','최신 계산기와 동일 · 각 조이너 독립')}${opt('shared','중복은 한 명으로 처리')}</select></label>
 <div class="three">${field('상대 일반 피해 비중 (%)','betaNormal',70,0,100,'any')}${field('상대 스킬 피해 비중 (%)','betaSkill',30,0,100,'any')}${field('상대 공포 유지 비율 (%)','betaTerror',50,0,100,'any')}</div></details>
 <details><summary>모델의 가정과 한계</summary><p>턴 시작 병력으로 양쪽 피해를 계산한 뒤 동시에 차감합니다. 앞줄 우선, 후열 공격, 확률 스킬과 일부 지속·주기 효과를 반영합니다.</p><p>기존 스킬 수치와 코드 분류를 사용합니다. 발동 정보가 없는 효과·공포·일반/스킬 피해 비중은 평균으로 근사합니다. 일부 주기와 지속시간은 기존 설명에서 재구성한 가정입니다.</p><p>보고서에 포함된 장비 스탯은 그대로 반영합니다. 별도 장비 전투 스킬, TG 특수 발동, 지원군 추가, 사망/중상 분류는 미구현입니다.</p><p>승률 구간은 반복 횟수에 따른 표본 오차만 나타냅니다. 모델 오류는 포함하지 않습니다. 최대 턴에 도달한 전투는 미결로 따로 집계합니다.</p><div class="beta-sources"><a href="https://centurygames.helpshift.com/hc/en/140-kingshot/faq/9125-combat-faq-1783436100/" target="_blank" rel="noopener">공식 전투 규칙</a><a href="https://kingshotsim.com/damage-formula" target="_blank" rel="noopener">피해 모델 참고</a><a href="https://kingshotsim.com/rally-and-troops" target="_blank" rel="noopener">병력 기본값 참고</a></div></details>`;
 document.querySelector('#settings article').after(article);
 const output=document.createElement('section');output.id='betaResults';output.hidden=true;byId('results').after(output);
 const status=document.createElement('div');status.id='betaStatus';status.hidden=true;
 status.innerHTML='<progress id="betaProgress" max="1" value="0" aria-label="시뮬레이션 진행률"></progress><p id="betaProgressText" role="status" aria-live="polite"></p><button type="button" id="betaStop">시뮬레이션 중지</button>';
 byId('calculate').after(status);
 const enemyLevels={};let mode='score',worker=null,runId=0,running=false,last=null,lastConfig=null,showRows=12,activeRow=0;
 function numeric(id){return Number(byId(id).value);}
 function enemySkills(){
  const names=troops.map((_,i)=>byId('betaLeader'+i).value).filter(Boolean);
  byId('betaEnemySkills').innerHTML=names.map(name=>{
   const levels=enemyLevels[name]??=[5,5,5];
   return '<fieldset><legend>'+name+'</legend>'+leaderNotes[name].map((n,i)=>'<label class="skillrow">'+n+'<select data-enemy="'+name+'" data-level="'+i+'" aria-label="'+name+' 상대 스킬 '+(i+1)+'">'+[0,1,2,3,4,5].map(l=>opt(l,l?'Lv. '+l:'미적용',l===levels[i])).join('')+'</select></label>').join('')+'</fieldset>';
  }).join('');
 }
 function candidates(){
  const gen=Number(byId('genSelect').value);
  return joinerOptions.map(({members},i)=>({name:members.find(n=>(heroGen[n]||1)<=gen)||members[0],capacity:byId('jgroup'+i).hidden?0:numeric('cap'+i)})).filter(c=>c.capacity);
 }
 function workload(){
  const count=B.combinations(candidates()).length,runs=numeric('betaRuns'),fast=byId('betaSearch').value==='fast'&&count>12;
  byId('betaWorkload').innerHTML='<span>후보 조합</span>: '+num(count)+' · <span>예상 전투 횟수</span>: '+num(fast?count*30+12*runs:count*runs);
  try{
   byId('betaCounts').innerHTML=sides.map((s,k)=>'<div>'+s+': '+B.allocate(numeric('betaCount'+k),troops.map((_,i)=>numeric('r'+k+i))).map((n,i)=>troops[i]+' '+num(n)).join(' · ')+'</div>').join('');
  }catch{byId('betaCounts').textContent='숫자의 입력 범위를 확인해 주세요.';}
  byId('betaTierWarning').hidden=![...article.querySelectorAll('[id^=betaTier] select,select[id^=betaTier]')].some(el=>el.value==='T11');
 }
 function syncEnemyGeneration(){
  const gen=numeric('genSelect');
  for(const id of ['betaLeader0','betaLeader1','betaLeader2','betaJoiner0','betaJoiner1','betaJoiner2','betaJoiner3']){
   const select=byId(id);
   for(const option of select.options){option.hidden=!!option.value&&(heroGen[option.value]||1)>gen;if(option.hidden&&select.value===option.value)select.value='';}
  }
  enemySkills();
 }
 function stop(message=''){
  runId++;worker?.terminate();worker=null;running=false;byId('calculate').disabled=false;status.hidden=true;
  if(message)byId('feedback').textContent=message;
 }
 function clear(message=false){
  const had=!!last||running;
  stop();last=null;lastConfig=null;output.hidden=true;
  if(message&&had)byId('feedback').textContent='입력이 바뀌어 결과를 초기화했어요.';
 }
 function setMode(next){
  if(next===mode)return;
  stop();mode=next;document.body.dataset.mode=mode;article.hidden=mode!=='beta';
  byId('modeScore').setAttribute('aria-selected',String(mode==='score'));byId('modeBeta').setAttribute('aria-selected',String(mode==='beta'));
  byId('modeScore').tabIndex=mode==='score'?0:-1;byId('modeBeta').tabIndex=mode==='beta'?0:-1;
  byId('calculate').textContent=mode==='beta'?'시뮬레이션 시작':'계산하기';byId('calculate').setAttribute('aria-controls',mode==='beta'?'betaResults':'results');
  byId('results').hidden=mode==='beta'||!results.length;output.hidden=mode!=='beta'||!last;
  byId('feedback').textContent='';
  if(mode==='beta'){
   byId('useEnemy').checked=true;readSettings();byId('stats').closest('details').open=true;workload();
  }
  article.querySelectorAll('input,select').forEach(el=>el.disabled=mode!=='beta');
  history.replaceState(null,'',mode==='beta'?'#beta':location.pathname+location.search);
 }
 byId('modeScore').onclick=()=>setMode('score');byId('modeBeta').onclick=()=>setMode('beta');
 modes.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();setMode(e.key==='Home'?'score':e.key==='End'?'beta':mode==='beta'?'score':'beta');byId(mode==='beta'?'modeBeta':'modeScore').focus();}});
 byId('betaStop').onclick=()=>stop('중지했어요. 입력값을 확인한 뒤 다시 실행할 수 있어요.');
 byId('betaSeedNew').onclick=()=>{byId('betaSeed').value=crypto.getRandomValues(new Uint32Array(1))[0];clear(true);};
 function copyEnemy(){
  byId('useEnemy').checked=true;
  for(let i=0;i<3;i++){
   byId('r1'+i).value=byId('r0'+i).value;
   for(let j=0;j<4;j++)byId('v1'+i+j).value=byId('v0'+i+j).value;
   byId('betaTier1'+i).value=byId('betaTier0'+i).value;
   for(let j=0;j<2;j++)byId('betaBase1'+i+j).value=byId('betaBase0'+i+j).value;
   byId('betaLeader'+i).value=byId('l'+i).value;
   if(byId('l'+i).value)enemyLevels[byId('l'+i).value]=(skillLevels[byId('l'+i).value]||[5,5,5]).slice();
  }
  byId('betaCount1').value=byId('betaCount0').value;
  ['normal','skill','terror'].forEach(k=>byId('beta'+k[0].toUpperCase()+k.slice(1)).value=byId(k).value);
  enemySkills();editSettings();clear(true);workload();
 }
 byId('betaCopy').onclick=copyEnemy;
 byId('betaExample').onclick=()=>{
  clear();byId('genSelect').value='4';applyGenerationFilter();
  for(let i=0;i<3;i++){
   byId('r0'+i).value=[50,20,30][i];byId('l'+i).value=['에릭','힐데','살로'][i];
   for(let j=0;j<4;j++)byId('v0'+i+j).value=500;
   byId('betaTier0'+i).value='T10';
   for(let j=0;j<2;j++)byId('betaBase0'+i+j).value=B.BASES.T10[i][j];
  }
  joinerOptions.forEach(({members},i)=>byId('cap'+i).value=['첸코','아마네','살로','페트라'].includes(members[0])?'4':'0');
  byId('betaCount0').value=1000000;byId('betaRuns').value='200';byId('betaSearch').value='fast';
  readSettings();copyEnemy();syncEnemyGeneration();
  ['첸코','아마네','살로','페트라'].forEach((n,i)=>byId('betaJoiner'+i).value=n);workload();
 };
 byId('settings').addEventListener('input',e=>{
  if(e.target.closest('#importer'))return;
  if(e.target.dataset.enemy!==undefined)enemyLevels[e.target.dataset.enemy][Number(e.target.dataset.level)]=Number(e.target.value);
  if(e.target.id.startsWith('betaLeader'))enemySkills();
  if(e.target.id.startsWith('betaTier')&&e.target.tagName==='SELECT'){
   const key=e.target.id.slice(8),i=Number(key[1]);
   for(let j=0;j<2;j++)byId('betaBase'+key+j).value=B.BASES[e.target.value][i][j];
  }
  if(e.target.id==='genSelect')syncEnemyGeneration();
  clear(true);workload();
 });
 // OCR applies values programmatically rather than through input events.
 byId('applyShot').addEventListener('click',()=>{clear(true);workload();});
 function getConfig(){
  const setting=readSettings();
  if(setting.msg)throw Error(setting.msg);
  if(!byId('useEnemy').checked)throw Error('상대 능력치 적용을 켜고 상대 보고서 스탯을 입력하세요.');
  if([...byId('settings').querySelectorAll('input:not(.draftStat)')].some(el=>!el.disabled&&!el.validity.valid))throw Error('숫자의 입력 범위를 확인해 주세요.');
  const armies=sides.map((_,s)=>{
   const counts=B.allocate(numeric('betaCount'+s),troops.map((_,i)=>numeric('r'+s+i)));
   const stats=troops.map((_,i)=>statNames.map((_,j)=>{
    if(counts[i]>0&&byId('v'+s+i+j).value==='')throw Error('양측의 편성 병종에 보고서 스탯 4개를 모두 입력하세요. 버프가 없으면 0을 입력하세요.');
    return numeric('v'+s+i+j);
   }));
   return {counts,stats,bases:troops.map((_,i)=>[numeric('betaBase'+s+i+'0'),numeric('betaBase'+s+i+'1')]),
    leaders:troops.map((_,i)=>s?byId('betaLeader'+i).value:byId('l'+i).value).filter(Boolean).map(name=>({name,levels:(s?enemyLevels[name]:skillLevels[name])||[5,5,5]})),
    joiners:s?[0,1,2,3].map(i=>byId('betaJoiner'+i).value).filter(Boolean):[],
    shares:s?{normal:numeric('betaNormal')/100,skill:numeric('betaSkill')/100,terror:numeric('betaTerror')/100}:setting.config.shares};
  });
  const config={sides:armies,candidates:setting.chosen,runs:numeric('betaRuns'),searchMode:byId('betaSearch').value,seed:numeric('betaSeed'),
   maxRounds:numeric('betaMaxRounds'),bypass:numeric('betaBypass')/100,volley:numeric('betaVolley')/100,counter:numeric('betaCounter')/100,petraMode:byId('betaPetra').value};
  B.validate(config,leaderBook,heroes);return structuredClone(config);
 }
 function progress(p){byId('betaProgress').value=p.done/p.total;byId('betaProgressText').innerHTML='<span>'+(p.phase==='screen'?'전체 조합 예비 탐색':'후보 조합 정밀 비교')+'</span> · '+num(p.done)+' / '+num(p.total);}
 async function run(event){
  if(mode!=='beta')return;
  event.preventDefault();event.stopImmediatePropagation();clear();let config;
  try{config=getConfig();}catch(e){byId('feedback').textContent=(words[e.message]||/^[가-힣]/.test(e.message))?e.message:'숫자의 입력 범위를 확인해 주세요.';return;}
  const id=++runId;running=true;lastConfig=config;byId('calculate').disabled=true;status.hidden=false;byId('betaProgress').value=0;
  byId('betaProgressText').textContent='브라우저에서 계산 중';byId('feedback').textContent='진행 중에는 완료된 전체 결과가 표시되지 않습니다.';
  let fallbackStarted=false;
  function complete(result){if(id!==runId||!result)return;worker?.terminate();worker=null;running=false;status.hidden=true;byId('calculate').disabled=false;last=result;showRows=12;activeRow=0;byId('feedback').textContent='';renderResults();output.scrollIntoView({block:'start',behavior:'smooth'});}
  function failed(){if(id!==runId)return;stop('계산 중 오류가 발생했어요. 입력값을 확인하고 다시 실행하세요.');}
  async function fallback(){
   if(fallbackStarted||id!==runId)return;fallbackStarted=true;worker?.terminate();worker=null;
   try{complete(await B.search(config,leaderBook,heroes,p=>{if(id===runId)progress(p);},()=>id!==runId));}catch{failed();}
  }
  try{
   worker=new Worker(new URL('beta-worker.js?v=beta-0.1.0',document.baseURI));
   worker.onmessage=e=>{if(id!==runId)return;if(e.data.type==='progress')progress(e.data.progress);else if(e.data.type==='complete')complete(e.data.result);else failed();};
   worker.onerror=e=>{e.preventDefault();fallback();};worker.postMessage(config);
  }catch{fallback();}
 }
 byId('settings').addEventListener('submit',run,true);
 function pct(n){return (100*n).toFixed(1)+'%';}
 function renderResults(){
  if(!last)return;const row=last.rows[activeRow],top=last.rows[0],second=last.rows[1];
  output.hidden=mode!=='beta';
  output.innerHTML=`<article class="beta-summary"><div class="beta-tag">BETA · ${last.version}</div><h2>베타 비교 결과</h2><p>${last.fast?'예비 탐색 후 선택된 후보만 정밀 비교한 결과입니다. 전체 최적 조합을 보장하지 않습니다.':'모든 조합을 같은 횟수로 비교했습니다.'}</p>
   <p class="small"><span>후보 조합</span>: ${num(last.screened)} · <span>조합</span>: ${num(last.finalists)} · <span>조합별 반복 횟수</span>: ${num(last.runs)}</p>
   <h3>${groupTeam(row.team)}</h3><strong class="beta-win">${pct(row.winRate)}</strong><span> 추정 승률</span>
   <p><span>표본 오차 구간 (95%)</span>: ${pct(row.ci[0])}–${pct(row.ci[1])}</p>
   <div class="beta-grid beta-metrics"><div><small>평균 아군 잔존</small><b>${num(row.meanAlly,0)}</b></div><div><small>평균 상대 잔존</small><b>${num(row.meanEnemy,0)}</b></div><div><small>평균 턴</small><b>${num(row.meanRounds,1)}</b></div><div><small>승 / 패 / 무승부 / 미결</small><b>${row.wins} / ${row.losses} / ${row.draws} / ${row.timeouts}</b></div></div>
   ${second&&top.ci[0]<=second.ci[1]?'<p class="beta-notice">표본 차이가 작습니다. 더 많이 반복해 비교하세요.</p>':''}
   ${last.rows.some(r=>r.timeouts)?'<p class="beta-notice">일부 전투가 최대 턴에 도달했습니다. 최대 턴을 높여 재실행하세요.</p>':''}
   <p class="small">무승부·미결도 전체 반복 횟수에 포함하며 승리로 세지 않습니다. 같은 승률이면 평균 아군 잔존, 상대 잔존 순서로 비교합니다.</p><button type="button" id="betaCsv">결과 CSV 저장</button></article>
   <article><h2>조합 순위</h2><div class="beta-table-wrap"><table><thead><tr><th>순위</th><th>조이너 조합</th><th>승률</th><th>잔존 병력</th></tr></thead><tbody>${last.rows.slice(0,showRows).map((r,i)=>'<tr'+(i===activeRow?' class="selected"':'')+'><td>'+(i+1)+'</td><td><button type="button" data-beta-row="'+i+'">'+groupTeam(r.team)+'</button></td><td>'+pct(r.winRate)+'</td><td>'+num(r.meanAlly,0)+'</td></tr>').join('')}</tbody></table></div>${showRows<last.rows.length?'<button type="button" id="betaMore">더 많은 결과</button>':''}</article><article id="betaTrace"></article>`;
  byId('betaCsv').onclick=downloadCsv;byId('betaMore')?.addEventListener('click',()=>{showRows+=20;renderResults();});
  output.querySelectorAll('[data-beta-row]').forEach(btn=>btn.onclick=()=>{activeRow=Number(btn.dataset.betaRow);renderResults();});
  renderTrace(row);
 }
 function renderTrace(row){
  const record=last.traces.find(t=>t.team.join('|')===row.team.join('|'));
  if(!record){byId('betaTrace').hidden=true;return;}
  const battle=record.battle,points=battle.history,max=Math.max(...points.flatMap(p=>[p.ally.reduce((a,b)=>a+b,0),p.enemy.reduce((a,b)=>a+b,0)]));
  const line=key=>points.map(p=>(40+p.round/Math.max(1,battle.rounds)*500).toFixed(1)+','+(190-p[key].reduce((a,b)=>a+b,0)/max*160).toFixed(1)).join(' ');
  byId('betaTrace').innerHTML='<h2>검증 표본의 첫 전투</h2><p class="small">평균 전투가 아닌 한 번의 예시입니다.</p><p>'+({win:'승리',loss:'패배',draw:'무승부',timeout:'미결'}[battle.outcome])+' · '+battle.rounds+' <span>턴</span></p><svg viewBox="0 0 560 220" role="img" aria-label="턴별 아군과 상대 잔존 병력"><path d="M40 20V190H540" fill="none" stroke="#607469"/><polyline points="'+line('ally')+'" fill="none" stroke="#b9e588" stroke-width="3"/><polyline points="'+line('enemy')+'" fill="none" stroke="#e6aa77" stroke-width="3"/><text x="40" y="212" fill="currentColor">0</text><text x="500" y="212" fill="currentColor">'+battle.rounds+'</text></svg><p><span class="ally-key">● 아군 잔존</span> · <span class="enemy-key">● 상대 잔존</span></p><details><summary>병력 구성표</summary><div class="beta-table-wrap trace-scroll"><table><thead><tr><th>턴</th>'+sides.map(s=>troops.map(t=>'<th>'+s+' '+t+'</th>').join('')).join('')+'</tr></thead><tbody>'+points.map(p=>'<tr><td>'+p.round+'</td>'+[...p.ally,...p.enemy].map(n=>'<td>'+num(n)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></details>';
 }
 function downloadCsv(){
  if(!last)return;
  const headers=['rank','lineup','wins','losses','draws','unresolved','trials','estimated_win_rate','ci95_low','ci95_high','mean_ally_survivors','mean_enemy_survivors','mean_rounds','seed','model','search','screened','finalists','petra_model','configuration_json'];
  const rows=last.rows.map((r,i)=>[i+1,r.team.join(' / '),r.wins,r.losses,r.draws,r.timeouts,r.n,r.winRate,...r.ci,r.meanAlly,r.meanEnemy,r.meanRounds,last.seed,last.version,last.fast?'shortlist':'all',last.screened,last.finalists,lastConfig.petraMode,JSON.stringify(lastConfig)]);
  const csv='\uFEFF'+[headers,...rows].map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=url;a.download='rally-beta-results.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
 }
 syncEnemyGeneration();workload();article.querySelectorAll('input,select').forEach(el=>el.disabled=true);
 const betaHelp=document.createElement('p');betaHelp.className='beta-stat-help';betaHelp.textContent='베타에서는 편성한 병종의 양쪽 스탯을 모두 입력하세요. 버프가 없으면 0을 입력하세요.';byId('stats').before(betaHelp);
 if(location.hash==='#beta')setMode('beta');
})();
