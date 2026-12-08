'use strict';
const {createHash,createPublicKey,sign,verify}=require('node:crypto');
const digest=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex');
const MAX=(1n<<64n)-1n;
const MAX_TX=100;
const key=/^[0-9a-f]{64}$/;
const signature=/^[0-9a-f]{128}$/;
function amount(x){if(typeof x!=='string'||!/^(0|[1-9][0-9]{0,19})$/.test(x)||BigInt(x)>MAX)throw Error('invalid amount');return BigInt(x);}
function address(x){if(typeof x!=='string'||!key.test(x))throw Error('invalid address');return x;}
function pub(x){return createPublicKey({key:Buffer.from('302a300506032b6570032100'+address(x),'hex'),format:'der',type:'spki'});}
function canonical(state){return [...state].sort(([a],[b])=>a<b?-1:a>b?1:0).map(([a,v])=>[a,v.balance.toString(),v.nonce.toString()]);}
function genesis(allocations){
 if(!Array.isArray(allocations)||allocations.length>1000)throw Error('invalid genesis');
 const state=new Map();let supply=0n;
 for(const [a,v] of allocations){address(a);if(state.has(a))throw Error('duplicate account');const balance=amount(v);supply+=balance;if(supply>MAX)throw Error('supply overflow');state.set(a,{balance,nonce:0n});}
 const body={version:1,domain:'LeanChain/local-ledger/v1',height:0,allocations:canonical(state),supply:supply.toString()};
 return {state,chainId:digest(body),head:digest(body),height:0,supply};
}
function message(chainId,tx){return Buffer.from(JSON.stringify(['LeanChain/transfer/v1',chainId,address(tx.from),address(tx.to),amount(tx.amount).toString(),amount(tx.nonce).toString()]));}
function signTransfer(chainId,tx,privateKey){return {...tx,signature:sign(null,message(chainId,tx),privateKey).toString('hex')};}
function apply(state,chainId,tx){
 const msg=message(chainId,tx);if(typeof tx.signature!=='string'||!signature.test(tx.signature)||!verify(null,msg,pub(tx.from),Buffer.from(tx.signature,'hex')))throw Error('invalid signature');
 const n=amount(tx.amount),nonce=amount(tx.nonce);if(n===0n||tx.from===tx.to)throw Error('invalid transfer');
 const from=state.get(tx.from),to=state.get(tx.to)||{balance:0n,nonce:0n};
 if(!from||from.nonce!==nonce||from.nonce===MAX||from.balance<n||to.balance+n>MAX)throw Error('invalid balance or nonce');
 state.set(tx.from,{balance:from.balance-n,nonce:nonce+1n});state.set(tx.to,{balance:to.balance+n,nonce:to.nonce});
}
function produce(parent,txs){
 if(!Array.isArray(txs)||txs.length>MAX_TX||!Number.isSafeInteger(parent.height+1))throw Error('invalid block');
 const state=new Map(parent.state);const transactions=[];
 for(const tx of txs){const t={from:tx.from,to:tx.to,amount:tx.amount,nonce:tx.nonce,signature:tx.signature};apply(state,parent.chainId,t);transactions.push(t);}
 const total=[...state.values()].reduce((n,v)=>n+v.balance,0n);if(total!==parent.supply)throw Error('supply invariant');
 const block={height:parent.height+1,previous:parent.head,chainId:parent.chainId,transactions,stateRoot:digest(canonical(state))};
 block.hash=digest(block);
 return {block,next:{...parent,state,height:block.height,head:block.hash}};
}
function replay(allocations,blocks){let p=genesis(allocations);for(const b of blocks){const r=produce(p,b.transactions);if(JSON.stringify(r.block)!==JSON.stringify(b))throw Error('invalid block');p=r.next;}return p;}
module.exports={genesis,signTransfer,produce,replay,canonical};
