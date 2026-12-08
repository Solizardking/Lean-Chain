const {genesis,choose,append,validate,stats}=require('./learning.cjs');
const {createHash}=require('node:crypto');
let journal=[genesis()];
const scores={'proof-search':8,'differential-test':15,'counterexample-search':11};
for(let round=1;round<=20;round++){
 const action=choose(journal);
 const evidence={before:40,after:40+scores[action],checksPassed:true,evidenceHash:createHash('sha256').update('synthetic:'+round+':'+action).digest('hex')};
 journal=append(journal,evidence);
}
console.log(JSON.stringify({mode:'synthetic-demo',rounds:journal.length-1,valid:validate(journal),stats:stats(journal),head:journal.at(-1).hash},null,2));
