'use strict';
const targets=Object.freeze([['prover','https://prover.clawdcompute.us/healthz'],['verify','https://prove.clawdcompute.us/healthz']]);
async function probe([name,url],fetchImpl){
 try {
  const r=await fetchImpl(url,{method:'GET',redirect:'error',signal:AbortSignal.timeout(5000),headers:{accept:'application/json'}});
  if(!r.ok||!r.headers.get('content-type')?.includes('application/json')||!r.body)throw Error('invalid response');
  const reader=r.body.getReader();let size=0;const chunks=[];
  try{while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>4096)throw Error('oversize');chunks.push(Buffer.from(value));}}finally{await reader.cancel().catch(()=>{});}
  const v=JSON.parse(Buffer.concat(chunks).toString('utf8'));
  if(v?.ok!==true||typeof v.model_configured!=='boolean')throw Error('unexpected response');
  return {name,status:'health-response',modelConfigured:v.model_configured};
 } catch{return {name,status:'unavailable',modelConfigured:null};}
}
function createHealth(fetchImpl=globalThis.fetch,now=Date.now){
 let cached=null,expires=0,inFlight=null;
 return async function health(){
  if(cached&&now()<expires)return cached;
  if(inFlight)return inFlight;
  inFlight=(async()=>{const endpoints=await Promise.all(targets.map(t=>probe(t,fetchImpl)));cached={observedAt:new Date(now()).toISOString(),assurance:'service-health-only',endpoints};expires=now()+60000;return cached;})();
  try{return await inFlight;}finally{inFlight=null;}
 };
}
module.exports={createHealth};
