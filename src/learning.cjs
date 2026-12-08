'use strict';
const {createHash}=require('node:crypto');
const ACTIONS=Object.freeze(['proof-search','differential-test','counterexample-search']);
const MAX_ROUNDS=1000;
const GENESIS=Object.freeze({height:0,previous:'0'.repeat(64),event:'LeanChain/research/v1'});
const hash=b=>createHash('sha256').update(JSON.stringify(b)).digest('hex');
function genesis(){return {...GENESIS,hash:hash(GENESIS)};}
function stats(chain){
 const result=Object.fromEntries(ACTIONS.map(a=>[a,{count:0,reward:0}]));
 for(const b of chain.slice(1)){const s=result[b.action];s.count++;s.reward+=b.reward;}
 return result;
}
// Deterministic bounded epsilon-free exploration: every fifth round
// chooses the least-used action; otherwise choose the best mean reward.
function choose(chain){
 const s=stats(chain);
 const unused=ACTIONS.find(a=>!s[a].count);
 if(unused)return unused;
 if(chain.length%5===0)return ACTIONS.reduce((a,b)=>s[b].count<s[a].count?b:a);
 return ACTIONS.reduce((a,b)=>s[b].reward*s[a].count>s[a].reward*s[b].count?b:a);
}
function normalize(e){
 if(!e||!Number.isInteger(e.before)||!Number.isInteger(e.after)||e.before<0||e.before>100||e.after<0||e.after>100||typeof e.checksPassed!=='boolean'||typeof e.evidenceHash!=='string'||!/^[a-f0-9]{64}$/.test(e.evidenceHash))throw Error('invalid experiment evidence');
 return {before:e.before,after:e.after,checksPassed:e.checksPassed,evidenceHash:e.evidenceHash};
}
function append(chain,evidence){
 if(!Array.isArray(chain)||chain.length<1||chain.length>MAX_ROUNDS||!validate(chain))throw Error('invalid or exhausted journal');
 const b=next(chain,evidence);
 if(chain.slice(1).some(x=>x.evidence.evidenceHash===b.evidence.evidenceHash))throw Error('duplicate evidence');
 return [...chain,b];
}
function next(chain,evidence){
 const e=normalize(evidence);
 const reward=e.checksPassed?e.after-e.before:-100;
 const b={height:chain.length,previous:chain.at(-1).hash,action:choose(chain),evidence:e,reward};
 return {...b,hash:hash(b)};
}
function validate(chain){
 try{
 if(!Array.isArray(chain)||chain.length<1||chain.length>MAX_ROUNDS+1||JSON.stringify(chain[0])!==JSON.stringify(genesis()))return false;
 const prefix=[genesis()];
 const seen=new Set();
 for(const b of chain.slice(1)){
 const expected=next(prefix,b.evidence);
 if(JSON.stringify(b)!==JSON.stringify(expected)||seen.has(expected.evidence.evidenceHash))return false;
 seen.add(expected.evidence.evidenceHash);prefix.push(expected);
 }
 return true;
 }catch{return false;}
}
module.exports={genesis,choose,append,validate,stats,MAX_ROUNDS};
