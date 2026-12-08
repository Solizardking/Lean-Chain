# LeanChain by Solana Clawd

## Research architecture
A local hash-chained experiment journal records candidate selection, evidence digest, bounded reward and parent hash. It is not a consensus protocol, validator, token ledger, or authenticated proof store. Anyone can recreate a history; an external trusted checkpoint is needed to detect wholesale rewriting.

The fixed policy selects one of three experiment classes: proof search, differential testing, counterexample search. It learns a tabular mean reward, initially explores each class, and periodically explores the least-used class. No model weights are trained. The maximum is 1,000 rounds per journal. Inputs are synthetic or externally supplied; check booleans and scores are not independently verified. Never treat a successful experiment as a Lean proof.

Future runner: observe failure -> propose bounded candidate in isolated workspace -> kernel check and differential tests -> independently attest evidence -> update research statistics -> propose human-reviewed PR. Fixed holdout corpus, pinned toolchain, resource limits, reproducible artifacts and no network/keys in untrusted build workers. Failed, unsupported and OOM outcomes remain separate from proofs. No automatic merge, validator change, signing, token minting or self-deployment.

## Chain roadmap
1. Specify deterministic state transition and genesis manifest in Lean 4, with explicit invariants.
2. Build local execution and verify reference semantics against Lean and tests.
3. Integrate lean-solana-kit and Clawd SDK at verified source pins; preserve upstream licenses.
4. Add authenticated block production, networking, consensus and fault tests before public testnet.
5. Add Block-0 Guard settlement and token adapters only after conservation, CPI and deployment verification gates.
6. Anchor experiment receipts to the eventual chain only after authenticated evidence validation.
7. Explore post-quantum cryptography under LeanChain Molt.

Keep research rewards outside consensus, token economics and execution rules. Policy changes require reviewed releases. Clawd Chain remains unchanged.

SVM foundation: lean-svm, pinned at or after the CPI account-resolution fix — see docs/SVM-FOUNDATION.md.
