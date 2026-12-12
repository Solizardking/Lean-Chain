# LeanChain ecosystem status

Evidence snapshot: December 11, 2026. This index connects related work without
vendoring other repositories or changing dependency pins. A merged change,
a kernel-checked model, a finite replay, a signed receipt, and an on-chain
deployment prove different things. None of them alone certifies LeanChain.

## The chain and its proof gates

- **Public foundation:** this repository contains the deterministic research
  journal, bounded learning policy, and a local reference ledger. The demo
  rewards are synthetic. The journal is not a distributed ledger.
- **Separate research backend:** work has advanced from deterministic signed
  transfer and replay models to address-keyed account projection (P4.5a) and
  translated batch correspondence (P4.5b). Treat the latter as a merged
  model milestone, not a claim of universal correspondence to the concrete
  runtime. The public [backend guide](BACKEND-BUILD.md) defines the boundary.
- **Still open:** historical execution correspondence, executable runtime
  refinement, independent replay of the release evidence, distributed
  consensus and validator operations. No public LeanChain transaction network,
  token, or bridge is implied. Clawd Chain is a separate test network.

## Execution, compiler, and Solana client

- [Pinned Lean SVM integration](../integration/lean-svm/README.md) tracks
  separate upstream, fork and kit revisions. The
  [Keccak parity contribution](https://github.com/aeyakovenko/lean-svm/pull/29)
  exercised one deterministic input at each of 1,030 lengths against Agave,
  not every message. The [CPI contribution](https://github.com/aeyakovenko/lean-svm/pull/42)
  covers by-key resolution and duplicate metas. Both PRs closed; the
  integration page links the corresponding upstream commits rather than
  claiming verbatim branch merges.
- [Lean Solana Client](https://github.com/Solizardking/lean-solana-client)
  added a bank-hash replay gate, non-voting shadow observer and offline
  shred batch receipts. The offline tool assumes a trusted leader schedule
  and does not vote, reach consensus or prove complete historical replay.
  [Its Curve v2 witness check](https://github.com/Solizardking/lean-solana-client/pull/31)
  accepted one normalized finalized SPL launch fixture and rejected six
  mutations. It does not independently prove finality or execution of the ELF.
- [SolanaOS](https://github.com/Solizardking/SolanaOS) includes a native Lean
  control API alongside the existing Go runtime. This is a staged migration,
  not a completed Lean replacement. Keep the local runtime, operator console
  and public read-only catalog separate.
- The [upstream Solana Clawd runtime](https://github.com/x402agent/solana-clawd/pull/164)
  merged scoped hardening and Lean evidence. Full executable refinement and a
  release attestation are not established by that change.

## Proofs, policy and receipts

- The [pinned verification workflow](../.github/workflows/pinned-lean-verification.yml)
  stages read-only checks and retains outputs even when jobs fail. An uploaded
  artifact is not automatically a passing verdict.
- [OpenClawd Agent Kit Guardian](https://github.com/Solizardking/OpenClawd-agent-kit/pull/5)
  models a restricted typed dispatcher and uses a finite 55-case decision
  comparison. It does not cover the general agent loop or arbitrary tools.
  [SkillHub](https://github.com/Solizardking/skillhub-main/pull/11) lists the
  proof, coding, paper trading and unsigned attestation workflows. Catalog
  admission is separate from policy-model verification.
- [LEAN Witness v1](https://github.com/Solizardking/clawd-chain-sdk/pull/32)
  defines canonical scoped receipts, offline signature checks and pinned
  issuer trust. [Archive and manifest matches](https://github.com/Solizardking/clawd-chain-sdk/pull/33)
  establish artifact identity for the checked files, not theorem correctness,
  runtime authorization, or on-chain publication.
- [AXIOM AiBRL](https://aibrl.clawdchain.trade/) is a research interface.
  [Clawd Prover](https://prove.clawdcompute.us/) and the
  [Lean MCP gateway](https://lean-mcp.clawdcompute.us/mcp) are separate service
  surfaces. A model can draft a proof; the Lean kernel checks it. A successful
  MCP handshake, model readiness, or rendered receipt is not an authenticated
  proof job. The [Lean Directory](https://github.com/Solizardking/lean-directory)
  is a discovery and evidence index, not a blanket certification.

## PQ and deployed Solana programs

- [PQ registry serialization and deposit-backed proofs](https://github.com/Solizardking/solana-os-pq/pull/3)
  address the registry model. [The SDK replay](https://github.com/Solizardking/clawd-chain-sdk/pull/29)
  records a pinned 91-declaration scope and leaves independent third-party replay
  and signer review open. The deployed registry stores commitments and uses
  Ed25519 authorization; it does not verify PQ signatures on-chain.
- [Falcon-512 / FN-DSA-512 upstream PR #37](https://github.com/aeyakovenko/lean-svm/pull/37)
  is open. It reports scoped proofs, compiler certificates and finite conformance
  results. A clean exact-head full-suite replay on another runner did not finish;
  full entrypoint-to-bytecode correspondence is not established. Wallet and
  post-quantum authorization experiments are not live LeanChain features.
- [Finalized Solana mainnet readback](https://github.com/Solizardking/lean-directory/blob/main/docs/evidence/solanaos-mainnet-readback.md)
  records Lean-built Airdrop, custom p-token and Bonding Curve v2, and the
  separate Rust PQ Registry. Curve v2 is an upgrade at the same address. These
  are Solana deployments, not LeanChain deployments. Reproduced bytes do not
  establish end-to-end proof coverage or a security audit.

## Scope of this update

Reviewed the 30 recently updated repositories visible to the project owner
and the relevant upstream links. This public page records only project-level
milestones and public evidence; it does not inventory private repositories,
copy their source or reports, publish keys, or claim deployments that were not
read back. Unrelated market, wallet, infrastructure and benchmark work is not
a LeanChain release milestone merely because it was reviewed.
