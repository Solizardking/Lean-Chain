'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createHash } = require('node:crypto');
const { execFileSync } = require('node:child_process');
const policy = require('../../src/learning.cjs');

const sha = bytes => createHash('sha256').update(bytes).digest('hex');
const out = process.argv[2];
assert(out, 'usage: node replay.cjs OUTPUT_DIRECTORY');
fs.mkdirSync(out, { recursive: true });
const repo = path.resolve(__dirname, '../..');
const source = fs.readFileSync(path.join(repo, 'formal/Ledger.lean'));
const sourceHash = '73465fe16daf61cbc2a2f7e70c66350abec67b18b6b8bbab37e3e8cfe29cc673';
assert.equal(sha(source), sourceHash, 'unexpected proof fixture');
const lean = process.env.LEAN_BIN || 'lean';
const version = execFileSync(lean, ['--version'], { encoding: 'utf8' }).trim();
assert.match(version, /\bversion 4\.36\.0,/);
assert.match(version, /\bcommit 611c117bfaf7b7ae1cfcf246ce6fba31e8f509e9\b/);
const statement = '∀ sender receiver quantity : Nat, quantity > 0 ∧ quantity ≤ sender → (sender - quantity) + (receiver + quantity) = sender + receiver';
const auditSource = Buffer.concat([source, Buffer.from(`
example : ${statement} := LeanChain.conservation
#print axioms LeanChain.conservation
`)]);
const check = path.join(out, 'Replay.lean');
fs.writeFileSync(check, auditSource);
const audit = execFileSync(lean, ['-DwarningAsError=true', check], { encoding: 'utf8', timeout: 30_000, maxBuffer: 64 * 1024 }).trim();
const match = audit.match(/^'LeanChain\.conservation' (depends on axioms: \[([^\]]*)\]|does not depend on any axioms)$/);
assert(match, 'missing or unexpected axiom audit');
const axioms = match[2] ? match[2].split(', ').sort() : [];
for (const ax of axioms) assert(['propext', 'Classical.choice', 'Quot.sound'].includes(ax), `unapproved axiom: ${ax}`);
const statementHash = sha(statement);
const jobId = sha('leanchain:receipt-v0:conservation:' + statementHash + ':' + sourceHash);
const bundle = {
  schema: 'leanchain.replay-bundle.v0',
  jobId, statement, statementHash, sourceHash,
  lean: version,
  checker: ['-DwarningAsError=true', 'Replay.lean'],
  checkedSource: auditSource.toString('utf8'),
  audit,
  axioms,
  scope: 'LeanChain.conservation, public reference transfer model only',
};
const bytes = Buffer.from(JSON.stringify(bundle, null, 2) + '\n');
const bundleHash = sha(bytes);
fs.writeFileSync(path.join(out, 'replay-bundle.json'), bytes);
fs.writeFileSync(path.join(out, 'commitment.bin'), Buffer.from(jobId + statementHash + bundleHash, 'hex'));
// This fixed fixture contributes one point only after replay succeeds. The
// learner does not choose verification criteria or confer execution privileges.
const starting = [policy.genesis()];
const checkpoint = policy.append(starting, { before: 0, after: 1, checksPassed: true, evidenceHash: bundleHash });
assert(policy.validate(checkpoint));
assert.throws(() => policy.append(checkpoint, checkpoint[1].evidence), /duplicate evidence/);
const learning = { action: checkpoint[1].action, reward: checkpoint[1].reward, nextAction: policy.choose(checkpoint), checkpoint };
fs.writeFileSync(path.join(out, 'policy-checkpoint.json'), JSON.stringify(learning, null, 2) + '\n');
console.log(JSON.stringify({ jobId, statementHash, bundleHash, axioms, nextAction: learning.nextAction }, null, 2));
