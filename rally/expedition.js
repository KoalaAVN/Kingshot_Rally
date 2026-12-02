// Values are percentages at level 5 unless an explicit level curve is supplied.
const infantry=0, cavalry=1, archer=2;
function effect(kind,max,options={}) {return {kind,max,...options}}
const attack=(max,options)=>effect('102',max,options);
const lethal=max=>effect('101',max);
const health=(max,options)=>effect('113',max,options);
const armor=max=>effect('112',max);
const damage=(max,options)=>effect('102',max,options);
const taken=(max,options)=>effect('211',max,options);
const prevent=(max,options)=>effect('111',max,options);
const hit=(max,options)=>effect('extra',max,options);
const curse=(max,options)=>effect('203',max,options);
const inf={ally:[infantry]}, cav={ally:[cavalry]}, bow={ally:[archer]}, line={ally:[infantry,archer]};
const doubleHit=hit(100,{rate:.25});
const persistentCurse=curse(50,{rate:1-.8**2});
const leaderBook={
 '아마데우스':[[lethal(25)],[attack(25)],[damage(50,{rate:.4,curve:[50,50,50,50,50],rateByLevel:[.08,.16,.24,.32,.4]})]],
 '헬가':[[prevent(20)],[attack(25)],[lethal(25)]],
 '제이벨':[[prevent(20)],[damage(50,{rate:.5})],[lethal(25)]],
 '살로':[[armor(10),health(15)],[],[lethal(25)]],
 '조이':[[hit(40,{rate:.2*3})],[attack(25)],[taken(50,{rate:.5})]],
 '힐데':[[attack(15),armor(10)],[doubleHit],[prevent(20)]],
 '마린':[[damage(20)],[persistentCurse],[damage(50,{rate:.5})]],
 '에릭':[[effect('202',20)],[prevent(20)],[health(25)]],
 '리틀페라':[[taken(50,{rate:.5})],[attack(50,{rate:.5})],[prevent(50,{rate:.4})]],
 '예거':[[damage(40,{rate:1-.8**3})],[persistentCurse],[health(25)]],
 '알카':[[prevent(70,{...line,rate:2/5})],[damage(100,inf),damage(10,{ally:[cavalry,archer]})],[damage(60,inf),taken(25,{requires:infantry})]],
 '마르고':[[attack(25)],[effect('dodge',20,{share:'normal'})],[hit(200,{...cav,rate:.25,curve:[120,140,160,180,200]})]],
 '로사':[[damage(50,{rate:.4})],[effect('201',20)],[attack(30,bow)]],
 '용비':[[prevent(50,{rate:.4})],[armor(25)],[doubleHit]],
 '스루드':[[prevent(15,line),damage(15,line)],[hit(100,{...cav,rate:.2})],[damage(25,{rate:.5,requires:cavalry}),prevent(25,{rate:.5,requires:cavalry})]],
 '비비안':[[taken(25)],[hit(100,{rate:.25}),taken(15,{rate:.25,curve:[5,7.5,10,12.5,15]})],[hit(60,{...bow,rate:.25})]],
 '트리톤':[[armor(25)],[effect('103',30,{share:'skill'})],[health(20,inf),health(30,{ally:[cavalry,archer]})]],
 '소피아':[[prevent(20)],[damage(200,{...cav,share:'terror'})],[damage(75,{share:'terror',depends:1})]],
 '양':[[hit(100,{rate:.25})],[hit(100,{...bow,rate:.4})],[damage(20)]],
 '찰스':[[curse(20)],[prevent(20)],[health(25)]],
 '아바':[[effect('212',25)],[taken(50,{rate:.5})],[lethal(25)]],
 '위우':[[attack(15),lethal(10)],[damage(30,{enemy:[archer]}),damage(25,{enemy:[infantry]})],[hit(25)]]
};
const leaderNotes={
 '아마데우스':['전군 파괴력','전군 공격','확률 피해 증가'],'헬가':['확률 피해 감소','전군 공격','전군 파괴력'],
 '제이벨':['확률 피해 감소','확률 피해 증가','전군 파괴력'],'살로':['전군 방어·체력','건설 효과 · 전투 점수 제외','전군 파괴력'],
 '조이':['확률 지속 피해 · 3턴 피해 합산','전군 공격','확률 취약 부여'],'힐데':['전군 공격·방어','확률 공격 강화','확률 피해 감소'],
 '마린':['확률 피해 증가','적 파괴력 감소 · 2턴','확률 피해 증가'],'에릭':['적 공격 감소','전군 피해 감소','전군 체력'],
 '리틀페라':['확률 취약 부여','확률 공격 증가','확률 피해 감소'],'예거':['확률 피해 증가 · 3턴','적 파괴력 감소 · 2턴','전군 체력'],
 '알카':['보병·궁병 피해 감소 · 5턴 중 2턴','병종별 피해 증가','보병 피해 증가·보병 공격 시 대상 취약'],
 '마르고':['전군 공격','일반 공격 회피','기병 확률 추가타'],'로사':['전군 확률 피해 증가','적 피해 감소','궁병 공격'],
 '용비':['확률 피해 감소','전군 방어','확률 공격 강화'],'스루드':['보병·궁병 피해 증감','기병 확률 추가 피해','기병 4회 공격당 2턴 전군 피해 증감'],
 '비비안':['대상 취약','주기 추가타·대상 취약','궁병 주기 추가타'],'트리톤':['전군 방어','전군 스킬 피해','병종별 체력'],
 '소피아':['확률 피해 감소','공포 중 기병 피해','공포 중 전군 피해'],'양':['전군 주기 추가타','궁병 확률 추가타','전군 확률 피해 증가'],
 '찰스':['적 파괴력 감소','전군 피해 감소','전군 체력'],'아바':['적 방어 감소','주기 취약 부여','전군 파괴력'],
 '위우':['전군 공격·파괴력','적 궁병·보병 상대 피해','확률 추가 피해']
};
function expeditionMatchup(leaders,config,ally,enemy){
 const totals={};
 let incoming=1;
 for(const name of leaders){
  const levels=config.levels?.[name]||[5,5,5];
  leaderBook[name].forEach((skill,index)=>{
   const level=levels[index];
   if(!level)return;
   for(const e of skill){
    if(e.ally&&!e.ally.includes(ally)||e.enemy&&!e.enemy.includes(enemy))continue;
    if(e.requires!==undefined&&!config.ally[e.requires]||e.depends!==undefined&&!levels[e.depends])continue;
    const value=e.curve?e.curve[level-1]:e.max*level/5;
    const rate=e.rateByLevel?.[level-1]??e.rate??1;
    const amount=value*rate*(e.share?config.shares[e.share]:1);
    if(e.kind==='dodge') incoming*=1-amount/100;
    else totals[e.kind]=(totals[e.kind]||0)+amount;
   }
  });
 }
 return {totals,incoming};
}
