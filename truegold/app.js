const plans = [
  ['5 weeks', [60,60,60,40,40]],
  ['9 weeks', [...Array(3).fill(20),...Array(6).fill(40)]],
  ['13 weeks', [...Array(10).fill(20),40,40,40]],
  ['Early TG6', [40,40,...Array(10).fill(20),40]],
  ['17-week KvK', Array(16).fill(20)]
];
const descriptions = [
  'Three 60-roll Mondays, then two 40-roll Mondays. Target all TG8 troops at the 5-week KvK.',
  'Three 20-roll Mondays, then six 40-roll Mondays. Target all TG8 troops at the 9-week KvK.',
  'Ten 20-roll Mondays, then three 40-roll Mondays. Aim for the 13-week KvK.',
  'Move two 40-roll Mondays to the opening weeks to fund TG6 troops at the first KvK.',
  'Sixteen 20-roll Mondays. Week 17 is available for a top-up if needed.'
];
const odds = [[1,.65,.25,.10],[2,.85,.15],[3,.85,.125,.02,.005],[3,.75,.15,.05,.03,.01,.005,.005]];
const prices = [20,50,100,130];
const yields = odds.map(([base,...weights]) => weights.reduce((sum,p,i)=>sum+(base+i)*p,0));
const targets = [[60,900,'Town Center TG6'],[135,2115,'All troops TG6'],[349,4878,'All troops TG7'],[650,7686,'All troops TG8']];
const el = id=>document.getElementById(id);
const fmt = n=>Math.round(n).toLocaleString('en-US');
let selected=2;
function roll(p,tier){
  const [base,...weights]=odds[tier];
  const next=Array(p.length+base+weights.length-1).fill(0);
  p.forEach((x,i)=>weights.forEach((w,j)=>next[i+j+base]+=x*w));
  return next;
}
function calculate(pattern, initial, balance, income){
  let p=[1], spent=0, mean=initial;
  const weekly=[], milestones=[];
  for(let week=0;week<=17;week++){
    const monday=pattern[week]||0;
    const before=spent;
    const availableBefore = balance + week * income - before;
    for(let day=0;day<7;day++){
      const count=day===0?monday:Number(monday>0);
      for(let i=0;i<count;i++){
        const tier=Math.floor((day===0?i:monday+day-1)/20);
        spent+=prices[tier]*(i===0?.5:1);
        p=roll(p,tier);
        mean+=yields[tier];
      }
      if(day===0 && [1,5,9,13,17].includes(week)){
        // Show each attainable tier separately at the same prep date.
        for(const [need,build,name] of targets){
          const chance=p.slice(Math.max(0,need-initial)).reduce((s,x)=>s+x,0);
          milestones.push({week,need,name,mean,chance,gap:Math.max(0,spent+build-balance-week*income)});
        }
      }
    }
    const cost = spent - before;
    if(monday) weekly.push({week,monday,cost,mean,shortfall:Math.max(0, cost - availableBefore)});
  }
  return {weekly,milestones,spent,mean};
}
const korean = {
  "5 weeks": "5주",
  "9 weeks": "9주",
  "13 weeks": "13주",
  "Early TG6": "첫 KvK TG6",
  "17-week KvK": "17주 KvK",
  "Three 60-roll Mondays, then two 40-roll Mondays. Target all TG8 troops at the 5-week KvK.": "월요일에 3주간 60회, 이후 2주간 40회 제련합니다. 개방 5주 뒤 KvK에서 3병종 TG8을 목표로 합니다.",
  "Three 20-roll Mondays, then six 40-roll Mondays. Target all TG8 troops at the 9-week KvK.": "월요일에 3주간 20회, 이후 6주간 40회 제련합니다. 개방 9주 뒤 KvK에서 3병종 TG8을 목표로 합니다.",
  "Ten 20-roll Mondays, then three 40-roll Mondays. Aim for the 13-week KvK.": "월요일에 10주간 20회, 이후 3주간 40회 제련합니다. 개방 13주 뒤 KvK가 목표입니다.",
  "Move two 40-roll Mondays to the opening weeks to fund TG6 troops at the first KvK.": "40회 제련하는 월요일을 첫 두 주로 앞당겨 첫 KvK에서 TG6 병력을 준비합니다.",
  "Sixteen 20-roll Mondays. Week 17 is available for a top-up if needed.": "16주간 매주 월요일 20회 제련합니다. 부족하면 17주차에 추가로 제련할 수 있습니다.",
  "Choose a Monday and enter non-negative whole numbers.": "월요일을 선택하고 0 이상의 정수를 입력하세요.",
  "Refinement budget": "제련용 일반 순금",
  "Total Truegold budget": "건설 포함 총 일반 순금",
  "Expected tempered incl. starting stock": "예상 정제순금 (시작 보유량 포함)",
  "1 / day": "매일 1회",
  "Town Center TG6": "시청 TG6",
  "All troops TG6": "3병종 TG6",
  "All troops TG7": "3병종 TG7",
  "All troops TG8": "3병종 TG8"
};
let language = 'en';
try { language = localStorage.getItem('truegoldLanguage') === 'ko' ? 'ko' : 'en'; } catch {}
const translate = value => language === 'ko' ? (korean[value] ?? value) : value;
const staticLabels = Array.from(document.querySelectorAll('[data-ko]'), node => [node, node.textContent]);
function applyLanguage(){
  document.documentElement.lang = language;
  document.title = language === 'ko' ? '순금 계산기 · 킹샷' : 'Truegold Planner · Kingshot';
  document.querySelector('.ks-nav').setAttribute('aria-label', language === 'ko' ? '연맹 도구' : 'Alliance tools');
  for(const [node,en] of staticLabels) node.textContent = language === 'ko' ? node.dataset.ko : en;
  const toggle = el('toggleLang');
  toggle.textContent = language === 'ko' ? 'English' : '한국어';
  toggle.lang = language === 'ko' ? 'en' : 'ko';
  Array.from(buttons.children).forEach((button,i)=>button.textContent=translate(plans[i][0]));
}
el('toggleLang').onclick=()=>{
  language = language === 'ko' ? 'en' : 'ko';
  try { localStorage.setItem('truegoldLanguage',language); } catch {}
  applyLanguage();
  render();
};
const buttons=el('plans');
plans.forEach(([label],i)=>{
  const b=document.createElement('button');b.textContent=label;
  b.onclick=()=>{selected=i;render()};buttons.append(b);
});
function render(){
  [...buttons.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===selected)));
  el('planText').textContent=translate(descriptions[selected]);
  const date=new Date(el('start').value+'T00:00:00Z');
  const values=['gold','tempered','income'].map(id=>el(id).valueAsNumber);
  const valid=date.getUTCDay()===1 && values.every(x=>Number.isSafeInteger(x)&&x>=0);
  el('results').hidden=!valid;
  el('error').textContent=valid?'':translate('Choose a Monday and enter non-negative whole numbers.');
  if(!valid)return;
  const label=w=>new Date(date.getTime()+w*604800000).toLocaleDateString(language==='ko'?'ko-KR':'en-GB',{month:'short',day:'numeric',timeZone:'UTC'});
  const r=calculate(plans[selected][1],values[1],values[0],values[2]);
  el('stats').innerHTML=[[fmt(r.spent),'Refinement budget'],[fmt(r.spent+7686),'Total Truegold budget'],[r.mean.toFixed(1),'Expected tempered incl. starting stock']].map(([v,k])=>'<div class="card"><strong>'+v+'</strong><span>'+translate(k)+'</span></div>').join('');
  const row=c=>'<tr>'+c.map(x=>'<td>'+x+'</td>').join('')+'</tr>';
  el('weeks').innerHTML=r.weekly.map(w=>{
    const costText = w.shortfall > 0
      ? `${fmt(w.cost)} <small style="color:#ffd7ad" title="Cumulative Truegold shortfall">(-${fmt(w.shortfall)})</small>`
      : fmt(w.cost);
    return row([label(w.week),w.monday,translate('1 / day'),costText,w.mean.toFixed(1)]);
  }).join('');
  const chance=p=>p===0?'0%':p<.001?'<0.1%':p>.999&&p<1?'>99.9%':Math.min(100,p*100).toFixed(1)+'%';
  const duration=plans[selected][1].length;
  el('milestones').innerHTML=r.milestones.filter(m=>{
    if(m.week > Math.max(duration, 1) && !(duration === 16 && m.week === 17)) return false;
    if(m.week === 1) return m.need <= 135;
    if(m.week === 5) return m.need >= 135;
    if(m.week === 9) return m.need >= 349;
    return m.need === 650;
  }).map(m=>row([label(m.week),translate(m.name),m.need,m.mean.toFixed(1),chance(m.chance),fmt(m.gap)])).join('');
}
document.querySelectorAll('input').forEach(input=>input.addEventListener('input',render));
applyLanguage();
render();
