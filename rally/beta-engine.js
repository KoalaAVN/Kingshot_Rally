/* Rally Lab experimental model v0.1. See BETA-NOTES.md for assumptions.
   Pure numerical code, shared by the page, worker and Node regression checks. */
(function (root) {
  'use strict';
  const VERSION = '0.1.0';
  // Community reference values, NOT official unit stats. Order: attack, health.
  const BASES = {
    T6: [[243,730],[730,243],[974,183]],
    T9: [[400,1200],[1200,400],[1600,300]],
    T10: [[472,1416],[1416,472],[1888,354]],
    'T10.1': [[491,1473],[1473,491],[1964,368]],
    'T10.2': [[515,1546],[1546,515],[2062,387]],
    'T10.3': [[541,1624],[1624,541],[2165,406]],
    'T10.4': [[568,1705],[1705,568],[2273,426]],
    'T10.5': [[597,1790],[1790,597],[2387,448]],
    T11: [[566,1699],[1699,566],[2266,390]]
  };
  const codes = ['101','102','103','211','212','extra','111','112','113','201','202','203','dodge'];
  function rng(seed) {
    let a = seed >>> 0;
    return () => { a += 0x6D2B79F5; let t=a; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; };
  }
  function allocate(total, ratios) {
    const sum=ratios.reduce((a,b)=>a+b,0);
    if(!Number.isSafeInteger(total)||total<1||!sum||ratios.some(v=>!Number.isFinite(v)||v<0)) throw Error('Invalid troop count or ratio');
    const raw=ratios.map(v=>total*v/sum), n=raw.map(Math.floor);
    const order=[0,1,2].sort((a,b)=>(raw[b]-n[b])-(raw[a]-n[a]));
    for(let k=0,left=total-n.reduce((a,b)=>a+b,0);k<left;k++) n[order[k]]++;
    return n;
  }
  function combinations(candidates) {
    const out=[];
    function visit(index,team){
      if(team.length===4){out.push(team);return;}
      for(let i=index;i<candidates.length;i++) for(let k=1;k<=Math.min(candidates[i].capacity,4-team.length);k++) visit(i+1,team.concat(Array(k).fill(candidates[i].name)));
    }
    visit(0,[]); return out;
  }
  function wilson(wins,n) {
    if(!n)return [0,1];
    const z=1.95996398454,p=wins/n,d=1+z*z/n,c=(p+z*z/(2*n))/d,h=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n))/d;
    return [Math.max(0,c-h),Math.min(1,c+h)];
  }
  // Timing reconstructed from the existing calculator's notes. Remaining
  // effects retain its averaged values; this is deliberately a hybrid beta.
  function timing(name,index,e,level){
    let chance=e.rateByLevel?.[level-1]??e.rate??1, duration=1,period=0,phase=0;
    if(name==='조이'&&index===0){chance=.2;duration=3;}
    if((name==='마린'||name==='예거')&&index===1){chance=.2;duration=2;}
    if(name==='예거'&&index===0){chance=.2;duration=3;}
    if(name==='알카'&&index===0){chance=1;period=5;duration=2;phase=1;}
    if(name==='스루드'&&index===2){chance=1;period=4;duration=2;}
    if(name==='비비안'&&(index===1||index===2)){chance=1;period=4;}
    if(name==='양'&&index===0){chance=1;period=4;}
    if(name==='아바'&&index===1){chance=1;period=2;}
    return {chance,duration,period,phase};
  }
  function compileSide(side,team,book,joinerBook){
    const effects=[];
    for(const hero of side.leaders){
      if(!book[hero.name])throw Error('Unknown captain: '+hero.name);
      book[hero.name].forEach((skill,index)=>{
        const level=hero.levels[index];
        if(!level)return;
        skill.forEach(e=>{
          if(e.depends!==undefined&&!hero.levels[e.depends])return;
          effects.push({...e,...timing(hero.name,index,e,level),
            value:(e.curve?e.curve[level-1]:e.max*level/5)*(e.share&&e.kind!=='dodge'?side.shares[e.share]:1),
            key:hero.name+':'+index,
            dodgeShare:e.kind==='dodge'?side.shares.normal:0});
        });
      });
    }
    let petra=0;
    team.forEach((name,index)=>{
      if(name==='페트라'){petra++;return;}
      if(!joinerBook[name])throw Error('Unknown joiner: '+name);
      for(const [kind,value] of Object.entries(joinerBook[name])){
        const e={kind,value,chance:1,duration:1,period:0,phase:0,key:'joiner:'+index};
        if(kind==='lineDamage'||kind==='lineGuard'){e.kind=kind==='lineDamage'?'102':'111';e.ally=[0,2];}
        if(name==='양'&&kind==='extra'){e.value=value*4;e.period=4;}
        effects.push(e);
      }
    });
    if(petra)effects.push({kind:'211',value:50,chance:1,duration:1,period:0,phase:0,key:'petra',petra});
    const atk=side.stats.map((s,i)=>side.bases[i][0]*(1+s[0]/100)*(1+s[1]/100)/10);
    const def=side.stats.map((s,i)=>side.bases[i][1]*(1+s[2]/100)*(1+s[3]/100)/10);
    return {effects,atk,def,counts:side.counts.slice()};
  }
  function sampleEffects(compiled,state,counts,round,random,options){
    const matrix=Array.from({length:9},()=>new Float64Array(13)),rolls=new Map();
    for(let k=0;k<compiled.effects.length;k++){
      const e=compiled.effects[k];
      if(e.requires!==undefined&&!counts[e.requires])continue;
      let probability=e.chance;
      if(e.petra){
        const copies=options.petraMode==='shared'?1:e.petra;
        probability=1-Math.pow(.5,counts.filter(n=>n>0).length*copies);
      }
      if(e.kind==='dodge')probability=e.value/100;
      let trigger;
      if(e.period)trigger=round%e.period===e.phase;
      else if(probability>=1)trigger=true;
      else {
        if(!rolls.has(e.key))rolls.set(e.key,random());
        trigger=rolls.get(e.key)<probability;
      }
      if(trigger)state[k]=round+e.duration-1;
      if((state[k]??0)<round)continue;
      for(let i=0;i<3;i++)for(let j=0;j<3;j++){
        if(e.ally&&!e.ally.includes(i)||e.enemy&&!e.enemy.includes(j))continue;
        const code=codes.indexOf(String(e.kind));
        if(code<0)throw Error('Unsupported skill code: '+e.kind);
        matrix[i*3+j][code]+=e.kind==='dodge'?e.dodgeShare:e.value/100;
      }
    }
    const offense=new Float64Array(9),defense=new Float64Array(9);
    for(let k=0;k<9;k++){
      const v=matrix[k]; let a=1,d=1;
      for(let i=0;i<6;i++)a*=1+v[i];
      for(let i=6;i<12;i++)d*=1+v[i];
      offense[k]=a; defense[k]=d/(1-Math.min(1,v[12]));
    }
    return {offense,defense};
  }
  function hitLoss(n,armyMin,attack,defense,multiplier=1){
    if(n<=0||multiplier===0||defense===Infinity)return 0;
    const loss=Math.sqrt(n*armyMin)*attack/defense*multiplier/100;
    if(!Number.isFinite(loss)||loss<0)throw Error('Non-finite damage');
    return Math.ceil(loss);
  }
  function damageRound(attacker,defender,n,m,aEffects,dEffects,armyMin,random,options){
    const losses=[0,0,0],front=m.findIndex(x=>x>0);
    if(front<0)return losses;
    for(let i=0;i<3;i++){
      if(!n[i])continue;
      let j=front;
      if(i===1&&m[2]>0&&random()<options.bypass)j=2;
      let multiplier=aEffects.offense[i*3+j]/dEffects.defense[j*3+i];
      if((i+1)%3===j)multiplier*=1+options.counter;
      if(i===2&&random()<options.volley)multiplier*=2;
      losses[j]+=hitLoss(n[i],armyMin,attacker.atk[i],defender.def[j],multiplier);
    }
    return losses.map((v,i)=>Math.min(v,m[i]));
  }
  function fight(a,b,options,seed,trace=false){
    const random=rng(seed), counts=[a.counts.slice(),b.counts.slice()],states=[[],[]];
    const sum=n=>n.reduce((a,b)=>a+b,0),armyMin=Math.min(sum(counts[0]),sum(counts[1]));
    let rounds=0; const history=trace?[{round:0,ally:counts[0].slice(),enemy:counts[1].slice()}]:null;
    while(sum(counts[0])>0&&sum(counts[1])>0&&rounds<options.maxRounds){
      rounds++;
      const ae=sampleEffects(a,states[0],counts[0],rounds,random,options),be=sampleEffects(b,states[1],counts[1],rounds,random,options);
      const toB=damageRound(a,b,counts[0],counts[1],ae,be,armyMin,random,options);
      const toA=damageRound(b,a,counts[1],counts[0],be,ae,armyMin,random,options);
      // Both sides attack using exactly the same round-start snapshot.
      counts[0]=counts[0].map((n,i)=>n-toA[i]);counts[1]=counts[1].map((n,i)=>n-toB[i]);
      if(trace)history.push({round:rounds,ally:counts[0].slice(),enemy:counts[1].slice()});
    }
    const ally=sum(counts[0]),enemy=sum(counts[1]);
    const outcome=ally===0&&enemy===0?'draw':enemy===0?'win':ally===0?'loss':'timeout';
    return {outcome,ally,enemy,rounds,history,counts};
  }
  function summarize(team,observations){
    const n=observations.n,ci=wilson(observations.wins,n);
    return {team,...observations,winRate:observations.wins/n,ci,
      meanAlly:observations.ally/n,meanEnemy:observations.enemy/n,meanRounds:observations.rounds/n};
  }
  function rank(rows){return rows.sort((a,b)=>b.winRate-a.winRate||b.meanAlly-a.meanAlly||a.meanEnemy-b.meanEnemy||a.team.join().localeCompare(b.team.join()));}
  function validate(config,book,joiners){
    if(!Array.isArray(config.sides)||config.sides.length!==2)throw Error('Two armies are required');
    for(const s of config.sides){
      if(s.counts.length!==3||s.counts.some(n=>!Number.isSafeInteger(n)||n<0||n>1e7)||!s.counts.some(Boolean))throw Error('Invalid army size');
      if(s.stats.length!==3||s.stats.some(row=>row.length!==4||row.some(n=>!Number.isFinite(n)||n<0||n>1e5)))throw Error('Invalid report stats');
      if(s.bases.length!==3||s.bases.some(row=>row.length!==2||row.some(n=>!Number.isFinite(n)||n<=0||n>1e6)))throw Error('Invalid base stats');
      if(s.leaders.length>3||s.leaders.some(h=>!book[h.name]||h.levels.length!==3||h.levels.some(n=>!Number.isInteger(n)||n<0||n>5)))throw Error('Invalid captain skills');
      if(s.joiners.length>4||s.joiners.some(n=>!joiners[n]))throw Error('Invalid enemy joiners');
      if(['normal','skill','terror'].some(k=>!Number.isFinite(s.shares[k])||s.shares[k]<0||s.shares[k]>1))throw Error('Invalid skill shares');
    }
    if(config.candidates.some(c=>!joiners[c.name]||!Number.isInteger(c.capacity)||c.capacity<0||c.capacity>4))throw Error('Invalid candidate');
    if(!Number.isInteger(config.runs)||config.runs<10||config.runs>5000)throw Error('Invalid repeat count');
    if(!Number.isInteger(config.seed)||config.seed<0||config.seed>4294967295)throw Error('Invalid seed');
    if(!Number.isInteger(config.maxRounds)||config.maxRounds<10||config.maxRounds>2000)throw Error('Invalid round limit');
    if(['bypass','volley','counter'].some(k=>!Number.isFinite(config[k])||config[k]<0||config[k]>1))throw Error('Invalid combat assumption');
    if(!['independent','shared'].includes(config.petraMode))throw Error('Invalid Petra mode');
  }
  async function search(config,book,joiners,notify=()=>{},cancelled=()=>false){
    validate(config,book,joiners);
    const teams=combinations(config.candidates);
    if(!teams.length)throw Error('No four-joiner combinations');
    const enemy=compileSide(config.sides[1],config.sides[1].joiners,book,joiners);
    let lastYield=Date.now();
    async function runBatch(batch,runs,phase,seedOffset){
      const rows=[];let done=0;
      for(let index=0;index<batch.length;index++){
        const team=batch[index],a=compileSide(config.sides[0],team,book,joiners);
        const obs={n:0,wins:0,losses:0,draws:0,timeouts:0,ally:0,enemy:0,rounds:0};
        for(let trial=0;trial<runs;trial++){
          if(cancelled())return null;
          // Same seed series for every lineup, fresh series for final validation.
          const result=fight(a,enemy,config,(config.seed+seedOffset+Math.imul(trial+1,2654435761))>>>0);
          obs.n++;obs[{win:'wins',loss:'losses',draw:'draws',timeout:'timeouts'}[result.outcome]]++;
          obs.ally+=result.ally;obs.enemy+=result.enemy;obs.rounds+=result.rounds;done++;
          if(Date.now()-lastYield>75){
            notify({phase,done,total:batch.length*runs,combinations:batch.length});
            await new Promise(resolve=>setTimeout(resolve,0));lastYield=Date.now();
          }
        }
        rows.push(summarize(team,obs));
      }
      return rank(rows);
    }
    const fast=config.searchMode==='fast'&&teams.length>12;
    let selected=teams,screening=[];
    if(fast){
      screening=await runBatch(teams,30,'screen',0);
      if(!screening)return null;
      selected=screening.slice(0,12).map(r=>r.team);
    }
    const rows=await runBatch(selected,config.runs,'final',fast?0x3C6EF372:0);
    if(!rows||cancelled())return null;
    // Fixed first validation sample: never choose the most flattering battle.
    const traces=rows.slice(0,20).map(row=>({team:row.team,
      battle:fight(compileSide(config.sides[0],row.team,book,joiners),enemy,config,(config.seed+(fast?0x3C6EF372:0)+2654435761)>>>0,true)}));
    return {version:VERSION,rows,traces,screened:teams.length,finalists:selected.length,fast,seed:config.seed,runs:config.runs};
  }
  root.RallyBeta={VERSION,BASES,rng,allocate,combinations,wilson,compileSide,sampleEffects,hitLoss,fight,rank,validate,search};
})(globalThis);
