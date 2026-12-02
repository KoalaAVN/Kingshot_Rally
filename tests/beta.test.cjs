const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'../rally');
const ctx=vm.createContext({console,setTimeout,Date,structuredClone});
for(const name of ['expedition.js','calc.js','beta-engine.js'])vm.runInContext(fs.readFileSync(path.join(root,name),'utf8'),ctx,{filename:name});
const {B,book,joiners}=vm.runInContext('({B:RallyBeta,book:leaderBook,joiners:heroes})',ctx);
const plain=x=>JSON.parse(JSON.stringify(x));let tests=0;
function check(name,fn){fn();tests++;console.log('PASS',name);}
const side=()=>({counts:[50000,20000,30000],stats:Array.from({length:3},()=>[500,500,500,500]),bases:plain(B.BASES.T10),leaders:[],joiners:[],shares:{normal:.7,skill:.3,terror:.5}});
const options={bypass:.2,volley:.1,counter:.1,petraMode:'independent',maxRounds:500};
check('largest remainder preserves exact total and absent types',()=>{
 assert.deepEqual(plain(B.allocate(7,[1,1,1])),[3,2,2]);assert.deepEqual(plain(B.allocate(103,[0,1,0])),[0,103,0]);
 assert.throws(()=>B.allocate(1,[0,0,0]));
});
check('report bonus +500% produces 6x on each of two attack factors',()=>{
 const s=side(),c=B.compileSide(s,[],book,joiners);assert.equal(c.atk[0],472*36/10);assert.equal(c.def[0],1416*36/10);
});
check('published reference arithmetic gives 189 losses',()=>assert.equal(B.hitLoss(40233,78872,680,2557.9,1.26),189));
check('same deterministic armies end in a draw',()=>{
 const a=B.compileSide(side(),[],book,joiners);const r=B.fight(a,a,{...options,bypass:0,volley:0},12,true);
 assert.equal(r.outcome,'draw');assert.equal(r.ally,0);assert.equal(r.enemy,0);
});
check('simultaneous attacks permit mutual annihilation',()=>{
 const s=side();s.counts=[1,0,0];s.bases=[[100000,1],[1,1],[1,1]];s.stats=s.stats.map(()=>[0,0,0,0]);
 const a=B.compileSide(s,[],book,joiners);assert.equal(B.fight(a,a,options,42).outcome,'draw');
});
check('frontline overkill never spills into another line in the same round',()=>{
 const s=side(),enemy=side();s.counts=[1000,1000,1000];s.bases=s.bases.map(()=>[100000,1000]);enemy.counts=[1,100,100];
 const r=B.fight(B.compileSide(s,[],book,joiners),B.compileSide(enemy,[],book,joiners),{...options,bypass:0,volley:0,maxRounds:1},2,true);
 assert.deepEqual(plain(r.counts[1]),[0,100,100]);assert.equal(r.outcome,'timeout');
});
check('trace conservation, integer losses, seed repeatability, no input mutation',()=>{
 const s=side();s.leaders=[{name:'힐데',levels:[5,5,5]}];const a=B.compileSide(s,['페트라','살로','첸코','아마네'],book,joiners),b=B.compileSide(side(),[],book,joiners),before=JSON.stringify(a);
 const r=B.fight(a,b,options,678,true);assert.deepEqual(plain(r),plain(B.fight(a,b,options,678,true)));assert.equal(JSON.stringify(a),before);
 for(let k=1;k<r.history.length;k++)for(const key of ['ally','enemy'])r.history[k][key].forEach((n,i)=>{assert.ok(Number.isInteger(n)&&n>=0);assert.ok(n<=r.history[k-1][key][i]);});
});
check('clear stat advantage improves outcome without artificial win noise',()=>{
 const strong=side();strong.stats=strong.stats.map(()=>[10000,10000,10000,10000]);
 const r=B.fight(B.compileSide(strong,[],book,joiners),B.compileSide(side(),[],book,joiners),options,1);assert.equal(r.outcome,'win');assert.ok(r.ally>0);
});
check('Petra chance tracks surviving troop types and duplicate mode',()=>{
 const a=B.compileSide(side(),['페트라','페트라'],book,joiners);
 const sampled=(counts,mode)=>{const random=B.rng(111);let successes=0;for(let k=0;k<10000;k++)if(B.sampleEffects(a,[],counts,1,random,{...options,petraMode:mode}).offense[0]>1)successes++;return successes/10000;};
 assert.ok(Math.abs(sampled([1,1,1],'shared')-.875)<.015);assert.ok(Math.abs(sampled([1,0,0],'shared')-.5)<.015);
 assert.ok(Math.abs(sampled([1,1,1],'independent')-.984375)<.01);
});
check('two-turn effect expires rather than becoming permanent',()=>{
 const s=side();s.leaders=[{name:'마린',levels:[0,5,0]}];const c=B.compileSide(s,[],book,joiners),state=[];
 assert.equal(B.sampleEffects(c,state,s.counts,1,()=>0,options).defense[0],1.5);
 assert.equal(B.sampleEffects(c,state,s.counts,2,()=>.99,options).defense[0],1.5);
 assert.equal(B.sampleEffects(c,state,s.counts,3,()=>.99,options).defense[0],1);
});
check('periodic skill first fires on fourth attack',()=>{
 const c=B.compileSide(side(),['양'],book,joiners),state=[];
 for(let r=1;r<=3;r++)assert.equal(B.sampleEffects(c,state,c.counts,r,()=>0,options).offense[0],1);
 assert.equal(B.sampleEffects(c,state,c.counts,4,()=>0,options).offense[0],2);
 assert.equal(B.sampleEffects(c,state,c.counts,5,()=>0,options).offense[0],1);
});
check('bounded joiner combinations are complete and unique',()=>{
 const rows=B.combinations([{name:'a',capacity:4},{name:'b',capacity:4},{name:'c',capacity:4}]);assert.equal(rows.length,15);assert.equal(new Set(rows.map(t=>t.join())).size,15);
 assert.equal(B.combinations([{name:'a',capacity:2},{name:'b',capacity:1}]).length,0);
});
check('Wilson interval includes uncertainty at 0 and 100 percent',()=>{assert.ok(B.wilson(0,100)[1]>.03);assert.ok(B.wilson(100,100)[0]<.97);});
(async()=>{
 const config={...options,sides:[side(),side()],candidates:[{name:'살로',capacity:4},{name:'첸코',capacity:4},{name:'아마네',capacity:4}],runs:10,searchMode:'fast',seed:52};
 const result=await B.search(config,book,joiners);
 check('screening uses independent validation with an equal trial count',()=>{
  assert.equal(result.screened,15);assert.equal(result.finalists,12);assert.equal(result.rows.length,12);
  for(const r of result.rows){assert.equal(r.n,10);assert.equal(r.wins+r.losses+r.draws+r.timeouts,r.n);assert.equal(r.winRate,r.wins/r.n);}
 });
 check('input validator rejects invalid numeric state',()=>{assert.throws(()=>B.validate({...config,seed:NaN},book,joiners));assert.throws(()=>B.validate({...config,runs:-1},book,joiners));});
 assert.equal(await B.search(config,book,joiners,()=>{},()=>true),null);tests++;console.log('PASS cancellation yields no partial ranking');
 console.log(`${tests} checks passed`);
})().catch(e=>{console.error(e);process.exitCode=1;});
