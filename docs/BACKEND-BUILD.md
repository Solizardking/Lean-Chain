# Build the LeanChain backend

LeanChain is independent research, not Clawd Chain's existing SVM testnet. Do not reuse its genesis, validator keys, data directories or volumes. The current website is an educational simulation, not connected to a network.

## 1. Reproduce the published foundation
Requires Node.js 20+ (22 recommended), Git, and optionally Lean 4.36.0 via elan.
```sh
git clone https://github.com/Solizardking/Lean-Chain
cd Lean-Chain
node --test src/learning.test.cjs src/ledger.test.cjs
node src/demo.cjs
```
The ledger and arithmetic model restored from PR #2 are local reference code, not consensus or SVM. The learning demo is synthetic. With the pinned Lean toolchain installed, run `lean formal/Ledger.lean` and audit axioms and statement hashes; the kernel verdict remains unconfirmed here. See [ledger boundaries](LEDGER.md).

## 2. Run the private backend prototype
Obtain the private LeanChain-Backend handoff from the maintainer, not this public repository. It contains a single-operator local journal, signed-block production, replay checks, persistence, and loopback-only read API. No npm dependencies. From the unpacked package:
```sh
node --test src/*.test.cjs
mkdir -m 700 data
node src/node.cjs demo data/journal.json
node src/node.cjs inspect data/journal.json
node src/node.cjs serve data/journal.json
```
In another terminal query `curl http://127.0.0.1:8787/v1/chain` and `curl http://127.0.0.1:8787/v1/blocks/1`. Use a fresh filename for each demo. Never reset existing data. The service serves a startup snapshot, not a live network; restart after local append. The package's own README defines its bounds and operational limitations. The new backend source is intentionally not published while the noncommercial release gate is unresolved.

## 3. Build the real chain in gates
| Stage | Implementation target | Required evidence |
|---|---|---|
| State model | Explicit unique genesis, canonical encoding, checked u64 balances and nonces | Kernel audit, deterministic replay, refinement tests |
| SVM | Pinned lean-svm 7373f1e3e48ee29361e784721ef6b7f465888397; separate older kit workspace | CPI by-key and duplicate-meta parity, Agave differential tests, build receipts |
| Proof workers | Isolated Lean 4 jobs, reviewed task types, pinned sources and toolchain | Independent kernel verdict, statement identity, axiom set and signed evidence |
| Recursive research | Bounded strategy selection from independently validated evidence; fixed holdout | Reproducible evaluation, no synthetic rewards presented as proof |
| Network | Producer authentication, peers, unique chain identity, consensus/finality, persistent checkpoints | Fault, restart and recovery tests; independent security review |
| Programs | Block-0 Guard, SPL/p-token/Token-2022 adapters, Molt PQ | Explicit invariants, runtime refinement and deployed-byte evidence |

No public transaction submission, real funds, mint, automated payouts or self-upgrading consensus during these stages.

## 4. Railway plan
Keep the current public website at https://lean.clawdchain.trade. After the [noncommercial release gate](licensing/NONCOMMERCIAL-POLICY.md) is satisfied, create a new private backend service in the dedicated LeanChain project, using a private source repository, isolated persistent volume and single writer. First verify the prototype, then add authenticated private networking, health checks, resource limits, backups and replay/restore drills. Do not expose the local prototype directly; it binds loopback intentionally. Public UI should receive only sanitized read-only status through an explicitly reviewed gateway. Run separate prover workers with no validator or treasury keys. The existing website and Clawd Chain are unaffected.

## Status
See [the ecosystem snapshot](ECOSYSTEM-STATUS.md) for later model milestones, including address-keyed and translated batch correspondence. These do not change the deployment status below.

Previously published PR #2 ledger source restored; private prototype tested locally with 11 passing Node tests. No Lean kernel check, actual network consensus, SVM execution or Railway backend deployment claimed. Domain and service status must be checked separately. Research units have no monetary value.
