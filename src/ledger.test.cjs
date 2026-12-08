const test=require('node:test');
const assert=require('node:assert/strict');
const {generateKeyPairSync}=require('node:crypto');
const {genesis,signTransfer,produce,replay,canonical}=require('./ledger.cjs');
function wallet(){const {publicKey,privateKey}=generateKeyPairSync('ed25519');return {address:publicKey.export({type:'spki',format:'der'}).subarray(-32).toString('hex'),privateKey};}
function fixture(){const a=wallet(),b=wallet(),alloc=[[a.address,'100']];const g=genesis(alloc);const tx=(over={},chainId=g.chainId,k=a.privateKey)=>signTransfer(chainId,{from:a.address,to:b.address,amount:'25',nonce:'0',...over},k);return {a,b,alloc,g,tx};}
test('signed transfer and deterministic replay conserve supply',()=>{const {a,b,alloc,g,tx}=fixture();const {block,next}=produce(g,[tx()]);assert.equal(next.state.get(a.address).balance,75n);assert.equal(next.state.get(b.address).balance,25n);assert.deepEqual(canonical(replay(alloc,[block]).state),canonical(next.state));assert.equal(g.state.get(a.address).balance,100n);});
test('replay and overspend rejected atomically',()=>{const {g,tx}=fixture();assert.throws(()=>produce(g,[tx(),tx()]));assert.throws(()=>produce(g,[tx({amount:'101'})]));assert.equal([...g.state.values()][0].balance,100n);});
test('wrong signer and cross-genesis signatures rejected',()=>{const {g,b,tx}=fixture();assert.throws(()=>produce(g,[tx({},g.chainId,b.privateKey)]));assert.throws(()=>produce(g,[tx({},'0'.repeat(64))]));});
test('tampered block rejected',()=>{const {alloc,g,tx}=fixture();const {block}=produce(g,[tx()]);block.stateRoot='0'.repeat(64);assert.throws(()=>replay(alloc,[block]));});
test('genesis order independent and duplicate rejected',()=>{const {a,b}=fixture();const x=[a.address,'10'],y=[b.address,'20'];assert.equal(genesis([x,y]).chainId,genesis([y,x]).chainId);assert.throws(()=>genesis([x,x]));});
test('noncanonical amount, zero and self transfer rejected',()=>{const {a,g,tx}=fixture();assert.throws(()=>tx({amount:'01'}));assert.throws(()=>produce(g,[tx({amount:'0'})]));assert.throws(()=>produce(g,[tx({to:a.address})]));});
