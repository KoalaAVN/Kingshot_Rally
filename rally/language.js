// Preserve the Korean source of each rendered label so toggling never rebuilds live form controls.
const labels={
 '영웅 최적화':'Hero optimizer','킹샷':'Kingshot','양측의 병력과 영웅 스킬을 반영해 집결원 4인 조합을 비교하세요.':'Compare four-joiner lineups using troop stats and expedition skills.',
 '병력 편성':'Troop setup','병종별 기본 능력치':'Base troop stats','랠리 보고서의 백분율을 입력하세요. 빈칸과 0은 기본 배율 1로 계산해요.':'Enter percentages from your rally report. Blank fields and zeros use a base multiplier of 1.',
 '영웅 편성':'Hero setup','집결장 영웅':'Rally captain heroes','집결장 계산 가정':'Captain skill assumptions',
 '확률 효과는 평균 발동률, 주기 효과는 장기 평균으로 환산합니다. 일반 공격과 스킬 피해 비중은 서로 다른 입력입니다. 전용 장비와 턴별 사상자는 제외합니다.':'Chance and periodic skills use average values. Incoming normal attacks and outgoing skill damage have separate shares. Widgets and round-by-round losses are excluded.',
 '받는 일반 공격 비중':'Incoming normal attack share','주는 스킬 피해 비중':'Outgoing skill damage share','공포 유지 비율':'Terror uptime',
 '기본 비중은 예시값입니다. 알카의 대상 취약은 보병이 있을 때 유지된다고 가정합니다. 다중 턴 디버프는 갱신 가능, 지속 피해는 회당 총 피해로 근사합니다.':'The default shares are examples. Alcar’s vulnerability is assumed active while Infantry are present. Multi-turn debuffs can refresh. Damage over time uses total damage per trigger.',
 '집결원 후보':'Eligible joiners','서버 세대 선택':'Server generation','조합당 4명':'4 slots per lineup','계산하기':'Calculate','조합 순위':'Lineup rankings','점수는 입력값과 스킬 배율에 따른 비교 지표입니다.':'Scores compare the supplied stats and skill multipliers.',
 '리포트 스크린샷 가져오기':'Import a report screenshot','보병·기병·궁병 능력치와 백분율이 보이는 부분을 올려주세요. 이미지는 이 기기에서 처리됩니다.':'Choose the section showing troop names, stats and percentages. The image is processed on your device.',
 '리포트 이미지':'Report image','보고서 배치':'Report layout','왼쪽 아군 · 오른쪽 상대':'Allies left · opponent right','왼쪽 상대 · 오른쪽 아군':'Opponent left · allies right','아군 한 열':'Allies only','상대 한 열':'Opponent only','이미지 읽기':'Read image','인식값을 확인하고 수정하세요. 빈칸은 기존 값을 유지합니다.':'Review the values and correct any errors. Blank cells preserve existing stats.','확인한 값 적용':'Apply reviewed stats',
 '먼저 이미지를 선택하세요.':'Choose an image first.','이미지에서 숫자를 읽는 중…':'Reading report values…','능력치 행을 찾지 못했어요. 병종 이름과 숫자가 보이도록 잘라 다시 시도하세요.':'No stat rows found. Crop the image to include the troop names and values, then try again.','이미지를 읽을 수 없어요. PNG 또는 JPG로 다시 시도하세요.':'Could not read this image. Try a PNG or JPEG.','인식한 칸:':'Recognized cells:','0 이상의 숫자를 입력하세요.':'Enter zero or a positive number.','능력치를 적용했어요.':'Stats applied.',
 '아군 병종 비율':'Allied troop mix','상대 병종 비율':'Opponent troop mix','상대 능력치 적용':'Use opponent stats','아군 능력치':'Allied stats','선택 안 함':'None','미적용':'Off','최대 인원':'capacity','제외':'Exclude','원정 스킬':'Expedition skills',
 '최대 인원의 합이 4명 이상이 되도록 설정해 주세요.':'Allow at least four joiner slots in total.','양측에 병종 비율을 하나 이상 입력해 주세요.':'Enter a positive troop ratio for each side.','숫자의 입력 범위를 확인해 주세요. 피해 비중과 유지 비율은 0~100%입니다.':'Check the inputs. Damage shares and uptime must be between 0 and 100%.',
 '총점':'Score','공격 효과':'Offense','방어 효과':'Defense','종합 효과':'Combined','조이너 효과':'Joiner effects','병종별 점수 보기':'Troop score breakdown','점수 계산 방식':'How scores work','SkillMod 계산 근거':'SkillMod reference','더 보기':'Show more',
 '집결장과 조이너의 같은 코드 효과를 더한 뒤, 서로 다른 코드의 배율을 곱합니다. 양측의 공격·파괴력·방어·체력의 곱을 비교하고 양측 병종 비율로 가중합합니다. 집결장의 원정 스킬은 각 아군·상대 병종 조합에 따로 적용합니다. 적 피해 감소는 상대 피해를 해당 코드 배율로 나눕니다. 파드 4명의 방어 효과는 ×1.80이며, 적 피해는 55.6%가 남습니다. 페트라는 아군 편성 병종 수(k)에 따라 턴당 1-(0.5^k) 확률(3병종 87.5%, 2병종 75%, 1병종 50%)로 계산합니다. 일반 피해 증가 효과는 코드 102로 가정하고, 추가타와 회피는 별도 평균값으로 근사합니다. 공격 배율은 기본 점수 가중평균이며 방어 배율은 종합 배율을 공격 배율로 나눈 값입니다.':'Same-code bonuses add and distinct codes multiply. The score compares the product of attack, lethality, defense and health, weighted by both sides’ troop ratios. Captain skills apply to each troop matchup. Four Fahds divide incoming damage by 1.80, leaving 55.6%. Petra uses 1-(0.5^k) proc rate based on active allied troop types (87.5% for 3 types, 75% for 2, 50% for 1). Generic damage increases use code 102. Extra hits and dodge use averages. Offense is weighted by base score. Defense equals the combined multiplier divided by offense.',
 '아군 파괴력 증가':'Allied lethality up','아군 공격 증가':'Allied attack up','아군 받는 피해 감소':'Allied damage taken down','아군 방어 증가':'Allied defense up','아군 체력 증가':'Allied health up','적이 주는 피해 감소':'Enemy damage dealt down','적 공격력 감소':'Enemy attack down',
 '보병':'Infantry','기병':'Cavalry','궁병':'Archers','아군':'Allies','상대':'Opponent','공격':'Attack','방어':'Defense','파괴력':'Lethality','체력':'Health','비율':'ratio',
 '아마데우스':'Amadeus','헬가':'Helga','조이':'Zoe','에릭':'Eric','알카':'Alcar','용비':'Long Fei','트리톤':'Triton','찰스':'Charles','제이벨':'Jabel','힐데':'Hilde','리틀페라':'Petra','마르고':'Margot','스루드':'Thrud','소피아':'Sophia','아바':'Ava','살로':'Saul','마린':'Marlin','예거':'Jaeger','로사':'Rosa','비비안':'Vivian','양':'Yang','위우':'Wee & Woo','아마네':'Amane','연우':'Yeonwoo','첸코':'Chenko','하워드':'Howard','퀸':'Quinn','고든':'Gordon','파드':'Fahd'
};
const skillLabels=[
 ['Allied lethality','Allied attack','Chance to increase damage'],['Chance to reduce damage taken','Allied attack','Allied lethality'],
 ['Chance to reduce damage taken','Chance to increase damage','Allied lethality'],['Allied defense and health','Construction only','Allied lethality'],
 ['Chance to apply damage over 3 turns','Allied attack','Chance to apply vulnerability'],['Allied attack and defense','Chance to boost an attack','Chance to reduce damage taken'],
 ['Chance to increase damage','Enemy lethality down for 2 turns','Chance to increase damage'],['Enemy attack down','Allied damage taken down','Allied health'],
 ['Chance to apply vulnerability','Chance to boost attack','Chance to reduce damage taken'],['Chance to boost damage for 3 turns','Enemy lethality down for 2 turns','Allied health'],
 ['Infantry and Archers take less damage for 2 of 5 turns','Troop-specific damage increase','Infantry damage and vulnerability on Infantry attacks'],
 ['Allied attack','Dodge normal attacks','Cavalry chance for an extra strike'],['Chance to boost allied damage','Enemy damage dealt down','Archer attack'],
 ['Chance to reduce damage taken','Allied defense','Chance to boost an attack'],['Infantry and Archer damage dealt and taken','Cavalry chance for extra damage','Allied damage buff and mitigation for 2 turns per 4 Cavalry attacks'],
 ['Target vulnerability','Periodic extra strike and vulnerability','Periodic extra Archer strike'],['Allied defense','Allied skill damage','Troop-specific health'],
 ['Chance to reduce damage taken','Cavalry damage during Terror','Allied damage during Terror'],['Periodic extra allied strike','Chance to an extra Archer strike','Chance to boost allied damage'],
 ['Enemy lethality down','Allied damage taken down','Allied health'],['Enemy defense down','Periodic vulnerability','Allied lethality'],['Allied attack and lethality','Damage against Archers and Infantry','Chance for extra damage']
];
Object.values(leaderNotes).forEach((notes,i)=>notes.forEach((note,j)=>labels[note]=skillLabels[i][j]));
Object.assign(labels,{'페트라':'Petra','보병·궁병 주는 피해 증가':'Infantry and Archer damage dealt up','보병·궁병 받는 피해 감소':'Infantry and Archer damage taken down','적 받는 피해 증가 (공격당 평균)':'Enemy damage taken up (per-attack average)','적 방어력 감소':'Enemy defense down','적 파괴력 감소':'Enemy lethality down','추가 피해 (평균)':'Extra damage (average)','보병·궁병 주는 피해 +15%, 받는 피해 감소 15%':'Infantry and Archers deal 15% more damage and gain 15% damage reduction','병종별 50% 확률 발동 (3병종 87.5% · 2병종 75% · 1병종 50%)':'50% proc per troop type (87.5% for 3 types · 75% for 2 · 50% for 1)'});
Object.assign(labels, window.betaLabels || {}, {'확률 효과는 평균 발동률, 주기 효과는 장기 평균으로 환산합니다. 일반 공격과 스킬 피해 비중은 서로 다른 입력입니다. 보고서에 포함된 장비 스탯은 반영하며, 별도 장비 스킬과 턴별 사상자는 이 탭에서 제외합니다.':'Chance and periodic skills use averages. Normal and skill damage use separate shares. Equipment stats already in the report are included; separate widget skills and round losses are excluded from this tab.','보고서에 포함된 장비 스탯은 반영하며, 별도 장비 스킬과 턴별 사상자는 이 탭에서 제외합니다.':'Equipment stats already in the report are included. Separate widget skills and round losses are excluded from this tab.','계산 모드':'Calculation mode','시뮬레이션 진행률':'Simulation progress','턴별 아군과 상대 잔존 병력':'Allied and opponent survivors by round'});
const keys=Object.keys(labels).sort((a,b)=>b.length-a.length);
const terms=new RegExp(keys.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|'),'g');
function english(text){
 return text.replace(/(\d+)세대 기준/g,'Gen $1').replace(/(\d+)위 조합/g,'Rank $1 lineup').replace(/최대 (\d+)명/g,'Up to $1').replace(/([\d,]+)개 조합 · 총점 순/g,'$1 lineups · by score').replace(/입력값으로 점수를 계산할 수 없는 (\d+)개 조합을 제외했어요\./g,'Excluded $1 unscorable lineups.').replace(terms,key=>labels[key]);
}
let language='ko';
try{language=localStorage.getItem('rally-language')==='en'?'en':'ko'}catch{}
const originals=new WeakMap();
function localize(root){
 if(root.nodeType===Node.TEXT_NODE){
  if(!root.parentElement||root.parentElement.closest('script,style,#language'))return;
  let pair=originals.get(root);
  if(!pair||root.data!==pair.shown)pair={ko:root.data};
  pair.shown=language==='en'?english(pair.ko):pair.ko;originals.set(root,pair);
  if(root.data!==pair.shown)root.data=pair.shown;
  return;
 }
 if(root.nodeType!==Node.ELEMENT_NODE||root.matches('script,style,#language'))return;
 if(root.hasAttribute('aria-label')){
  root.dataset.koLabel??=root.getAttribute('aria-label');
  root.setAttribute('aria-label',language==='en'?english(root.dataset.koLabel):root.dataset.koLabel);
 }
 for(const child of root.childNodes)localize(child);
}
function showLanguage(){
 document.documentElement.lang=language;document.title=language==='en'?'Rally Lab · Hero optimizer':'Rally Lab · 영웅 최적화';
 $('language').textContent=language==='en'?'한국어':'English';$('language').lang=language==='en'?'ko':'en';
 localize(document.body);
}
$('language').onclick=()=>{language=language==='ko'?'en':'ko';try{localStorage.setItem('rally-language',language)}catch{}showLanguage()};
showLanguage();
new MutationObserver(changes=>{for(const change of changes){if(change.type==='characterData')localize(change.target);else for(const node of change.addedNodes)localize(node)}}).observe(document.body,{childList:true,subtree:true,characterData:true});
