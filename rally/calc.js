const heroes={
 '첸코':{101:25},'아마데우스':{101:25},'연우':{101:25},'아마네':{102:25},'마르고':{102:25},'힐데':{102:15,112:10},
 '하워드':{111:20},'퀸':{111:20},'소피아':{111:20},'살로':{112:10,113:15},'트리톤':{112:25},'고든':{113:25},
 '스루드':{lineDamage:15,lineGuard:15},'페트라':{211:25},'파드':{201:20},'에릭':{202:20},'양':{extra:25},
 '찰스':{203:20},'아바':{212:25},'위우':{102:15,101:10}
};
const heroGen={
 '첸코':1,'연우':1,'아마네':1,'하워드':1,'퀸':1,'고든':1,'파드':1,'아마데우스':1,'살로':1,
 '힐데':2,'에릭':2,
 '페트라':3,
 '마르고':4,'알카':4,'로사':4,
 '스루드':5,'용비':5,'비비안':5,
 '트리톤':6,'소피아':6,'양':6,
 '찰스':7,'아바':7,'위우':7
};
const joinerGroups=[
 {label:'파괴력 +25%',members:['첸코','연우','아마데우스']},
 {label:'공격 +25%',members:['아마네','마르고']},
 {label:'받는 피해 감소 20%',members:['하워드','퀸','소피아']}
];
const groupByHero=new Map(joinerGroups.flatMap(group=>group.members.map(name=>[name,group])));
function groupTeam(team){
 const counts=new Map();
 for(const name of team){
  const label=groupByHero.get(name)?.label??name;
  counts.set(label,(counts.get(label)||0)+1);
 }
 return [...counts].map(([label,count])=>count===1?label:label+' ×'+count).join(' · ');
}
const effectNames={lineDamage:'보병·궁병 주는 피해 증가',lineGuard:'보병·궁병 받는 피해 감소',211:'적 받는 피해 증가 (공격당 평균)',212:'적 방어력 감소',101:'아군 파괴력 증가',102:'아군 공격 증가',111:'아군 받는 피해 감소',112:'아군 방어 증가',113:'아군 체력 증가',201:'적이 주는 피해 감소',202:'적 공격력 감소',203:'적 파괴력 감소',extra:'추가 피해 (평균)'};
function evaluateTeam(team,leaders,config){
 const effects={};
 const activeTroopCount=config.ally.filter(r=>r>0).length||1;
 const petraCount=team.filter(n=>n==='페트라').length;
 for(const name of team){
  if(name==='페트라')continue;
  for(const [code,value] of Object.entries(heroes[name])) effects[code]=(effects[code]||0)+value;
 }
 if(petraCount>0){
  const procRate=1-Math.pow(0.5,activeTroopCount*petraCount);
  effects[211]=(effects[211]||0)+Number((50*procRate).toFixed(2));
 }
 let base=0,offensiveScore=0,score=0;
 const matchups=config.ally.map((ratio,i)=>config.enemy.map((enemyRatio,j)=>{
  const weight=ratio*enemyRatio*config.allyPower[i]/config.enemyPower[j];
  if(!weight)return 0;
  const {totals,incoming}=config.expedition[i][j];
  const scoped=i===cavalry?{}:{102:effects.lineDamage,111:effects.lineGuard};
  const percent=key=>((totals[key]||0)+(effects[key]||0)+(scoped[key]||0))/100;
  const up=key=>1+percent(key);
  const offense=up(101)*up(102)*up(103)*up(211)*up(212)*up('extra');
  const defense=up(111)*up(112)*up(113)*up(201)*up(202)*up(203)/incoming;
  const points=weight*offense*defense;
  base+=weight;
  offensiveScore+=weight*offense;
  score+=points;
  return points;
 }));
 return {team,effects,attack:offensiveScore/base,defense:score/offensiveScore,multiplier:score/base,score,matchups};
}
function rankTeams(candidates,leaders,config){
 config={...config,expedition:config.ally.map((_,i)=>config.enemy.map((_,j)=>expeditionMatchup(leaders,config,i,j)))};
 const results=[];
 function choose(start,chosen){
  if(chosen.length===4){results.push(evaluateTeam(chosen,leaders,config));return}
  for(let i=start;i<candidates.length;i++){
   const {name,capacity}=candidates[i];
   for(let count=1;count<=Math.min(capacity,4-chosen.length);count++){
    choose(i+1,[...chosen,...Array(count).fill(name)]);
   }
  }
 }
 choose(0,[]);
 return results.sort((a,b)=>Number.isFinite(b.score)-Number.isFinite(a.score)||b.score-a.score||groupTeam(a.team).localeCompare(groupTeam(b.team),'ko'));
}
