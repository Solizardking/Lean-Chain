const test=require('node:test');
const assert=require('node:assert/strict');
const {genesis,choose,append,validate,stats}=require('./learning.cjs');
const evidence=(id,before=20,after=30,checksPassed=true)=>({before,after,checksPassed,evidenceHash:id.toString(16).padStart(64,'0')});
test('genesis deterministic',()=>{assert.deepEqual(genesis(),genesis());assert.ok(validate([genesis()]));});
test('explores all actions then exploits best score',()=>{
 let c=[genesis()];for(let i=1;i<=3;i++)c=append(c,evidence(i,0,i*10));
 assert.equal(choose(c),'counterexample-search');
 assert.equal(stats(c)['counterexample-search'].reward,30);
 assert.ok(validate(c));
});
test('failed checks penalized',()=>{const c=append([genesis()],evidence(1,0,100,false));assert.equal(c[1].reward,-100);});
test('tampering rejected',()=>{const c=append([genesis()],evidence(1));c[1].reward=99;assert.equal(validate(c),false);});
test('invalid evidence rejected',()=>assert.throws(()=>append([genesis()],evidence(1,0,101))));
test('duplicate evidence rejected',()=>{const c=append([genesis()],evidence(1));assert.throws(()=>append(c,evidence(1)),/duplicate/);});
